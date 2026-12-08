// Maile po opłaceniu vouchera (Resend, REST): do kupującego z linkiem do PDF i kopia do gabinetu.
// PDF generuje przeglądarka na stronie z linku (src/shop-vouchers-voucher.njk) – bez załącznika.
// Treść budujemy jako akapity tekstu; HTML to te same akapity, escapowane (dedykacja pochodzi od klienta).

import { lines } from '../../src/assets/js/voucher.js';
import { catalog } from '../../lib/voucher-catalog.js';
import site from '../../src/_data/site.js';

const PHONE = site.phone.replace(/^\+48(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3');
const date = (iso) => iso.split('-').reverse().join('.');

const T = {
  pl: {
    subject: (n) => `Twój voucher podarunkowy Hair & Hair ${n}`,
    hello: 'Dzień dobry,',
    thanks: 'dziękujemy za zakup vouchera podarunkowego Hair & Hair! Voucher w PDF – gotowy do wydruku lub przesłania dalej – pobierzesz tutaj:',
    keep: 'Link działa przez cały okres ważności vouchera – zachowaj tego maila.',
    number: 'Numer vouchera',
    valid: 'Ważny do',
    what: 'Voucher obejmuje',
    amount: (a) => `${a} zł do wykorzystania na dowolne usługi gabinetu`,
    pickup: `Voucher papierowy w opakowaniu prezentowym czeka na odbiór w gabinecie (${site.address}). Skontaktuj się z gabinetem, aby ustalić termin odbioru: ${PHONE} lub ${site.email}.`,
    locker: (o) => `Voucher papierowy w opakowaniu prezentowym wyślemy do Paczkomatu ${o.locker} w ciągu 2 dni roboczych. Kod odbioru InPost wyśle SMS-em na numer ${o.phone}.`,
    booking: 'Wizytę można umówić przez Booksy lub telefonicznie, podając numer vouchera.',
    bye: 'Pozdrawiam serdecznie\nNatalia Kuklińska\nHair & Hair – gabinet trychologiczny',
  },
  en: {
    subject: (n) => `Your Hair & Hair gift voucher ${n}`,
    hello: 'Hello,',
    thanks: 'thank you for buying a Hair & Hair gift voucher! Download the PDF voucher – ready to print or forward – here:',
    keep: 'The link works for as long as the voucher is valid – keep this email.',
    number: 'Voucher number',
    valid: 'Valid until',
    what: 'The voucher covers',
    amount: (a) => `${a} zł to be used for any services at the clinic`,
    pickup: `The printed voucher in gift packaging is waiting for you at the clinic (${site.address}). Please contact the clinic to arrange the pickup: ${PHONE} or ${site.email}.`,
    locker: (o) => `We will send the printed voucher in gift packaging to the InPost parcel locker ${o.locker} within 2 business days. InPost will text the pickup code to ${o.phone}.`,
    booking: 'Book a visit via Booksy or by phone, giving the voucher number.',
    bye: 'Kind regards\nNatalia Kuklińska\nHair & Hair – trichology clinic',
  },
};

const what = (order) =>
  order.amount ? [(T[order.locale] || T.pl).amount(order.amount)] : lines(order, catalog).map((l) => `${l.qty} × ${l.name} – ${l.price * l.qty} zł`);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const linkify = (html) => html.replace(/https?:\/\/[^\s<]+/g, (u) => `<a href="${u}">${u}</a>`);

function message({ from, to, replyTo, subject, paragraphs }) {
  return {
    from,
    to: [to],
    reply_to: replyTo,
    subject,
    text: paragraphs.join('\n\n'),
    html: paragraphs.map((p) => `<p>${linkify(esc(p)).replace(/\n/g, '<br>')}</p>`).join('\n'),
  };
}

export function buyerEmail(order, voucher, env) {
  const t = T[order.locale] || T.pl;
  const paragraphs = [
    t.hello,
    `${t.thanks}\n${voucher.link}`,
    t.keep,
    `${t.number}: ${voucher.number}\n${t.valid}: ${date(voucher.validUntil)}`,
    `${t.what}:\n${what(order).join('\n')}`,
    order.delivery === 'pickup' && t.pickup,
    order.delivery === 'locker' && t.locker(order),
    t.booking,
    t.bye,
  ].filter(Boolean);
  return message({ from: env.FROM_EMAIL, to: voucher.email, replyTo: env.CLINIC_EMAIL, subject: t.subject(voucher.number), paragraphs });
}

// Kopia dla gabinetu – zawsze po polsku, z tym, co trzeba zrobić (wydruk, wysyłka).
export function clinicEmail(order, voucher, env) {
  const todo = { pickup: 'ODBIÓR W GABINECIE – wydrukuj voucher (link niżej), klient skontaktuje się w sprawie odbioru', locker: 'PACZKOMAT – wydrukuj voucher (link niżej) i wyślij' }[order.delivery];
  const paragraphs = [
    `Nowy voucher ${voucher.number} – opłacony ${order.paid} zł.`,
    todo && `Do zrobienia: ${todo}`,
    order.delivery === 'locker' && `Paczkomat: ${order.locker}\nTelefon odbiorcy: ${order.phone}\nE-mail: ${voucher.email}`,
    `Kupujący: ${voucher.email}\nJęzyk: ${order.locale}\nWażny do: ${date(voucher.validUntil)}\nWartość vouchera: ${order.value} zł`,
    `Voucher obejmuje:\n${what({ ...order, locale: 'pl' }).join('\n')}`,
    [order.to && `Dla: ${order.to}`, order.from && `Od: ${order.from}`, order.message && `Dedykacja: ${order.message}`].filter(Boolean).join('\n'),
    `Voucher (PDF do wydruku): ${voucher.link}`,
    'Ten sam link klient dostał e-mailem. Rejestr i oznaczanie wykorzystania: panel /admin.',
  ].filter(Boolean);
  const tag = { pickup: ' – odbiór w gabinecie', locker: ' – Paczkomat' }[order.delivery] || '';
  return message({ from: env.FROM_EMAIL, to: env.CLINIC_EMAIL, replyTo: voucher.email, subject: `Nowy voucher ${voucher.number} – ${order.paid} zł${tag}`, paragraphs });
}

export async function sendEmail(payload, apiKey) {
  if (!apiKey) {
    // tryb na sucho (lokalnie, bez klucza): tylko log
    console.log('[mail na sucho]', payload.to, payload.subject, '\n' + payload.text);
    return;
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
