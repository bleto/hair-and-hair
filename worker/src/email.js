// Maile po opłaceniu vouchera (Resend, REST): do kupującego z linkiem do PDF i kopia do gabinetu.
// PDF generuje przeglądarka na stronie z linku (src/shop-vouchers-voucher.njk) – bez załącznika.
// Treść to lista bloków: tekst, { button } albo { rows }. Z nich powstaje wersja tekstowa i HTML w szablonie
// marki (layout() niżej – tabele i style inline, bo tak czytają maile Gmail i Outlook). Tekst jest escapowany
// (dedykacja pochodzi od klienta). Logo: PNG ze strony – Gmail nie pokazuje SVG.

import { lines, pln } from '../../src/assets/js/voucher.js';
import { catalog } from '../../lib/voucher-catalog.js';
import site from '../../src/_data/site.js';

const PHONE = site.phone.replace(/^\+48(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3');
const date = (iso) => iso.split('-').reverse().join('.');

const T = {
  pl: {
    subject: (n) => `Twój voucher podarunkowy Hair & Hair ${n}`,
    title: 'Twój voucher jest gotowy',
    hello: 'Dzień dobry,',
    thanks: 'dziękujemy za zakup vouchera podarunkowego Hair & Hair! Voucher w PDF – gotowy do wydruku lub przesłania dalej – pobierzesz tutaj:',
    download: 'Pobierz voucher (PDF)',
    keep: 'Link działa przez cały okres ważności vouchera – zachowaj tego maila.',
    details: 'Szczegóły vouchera',
    paper: 'Voucher papierowy',
    visit: 'Wizyta',
    number: 'Numer vouchera',
    valid: 'Ważny do',
    what: 'Voucher obejmuje',
    amount: (a) => `${a} zł do wykorzystania na dowolne usługi gabinetu`,
    pickup: `Voucher papierowy w opakowaniu prezentowym czeka na odbiór w gabinecie (${site.address}). Skontaktuj się z gabinetem, aby ustalić termin odbioru: ${PHONE} lub ${site.email}.`,
    locker: (o) => `Voucher papierowy w opakowaniu prezentowym wyślemy do Paczkomatu ${o.locker} w ciągu 2 dni roboczych, na odbiorcę ${o.recipientName}. Kod odbioru InPost wyśle SMS-em na numer ${o.phone} i e-mailem na adres ${o.recipientEmail}.`,
    booking: 'Wizytę można umówić przez Booksy lub telefonicznie, podając numer vouchera.',
    terms: (url) => `Zakup podlega regulaminowi: ${url}\nMożesz odstąpić od umowy w ciągu 14 dni od zakupu, jeśli voucher nie został wykorzystany – wystarczy napisać na ${site.email}, podając numer vouchera.`,
    bye: ['Pozdrawiam serdecznie', 'Natalia Kuklińska', 'Trycholog · Hair & Hair'],
  },
  en: {
    subject: (n) => `Your Hair & Hair gift voucher ${n}`,
    title: 'Your voucher is ready',
    hello: 'Hello,',
    thanks: 'thank you for buying a Hair & Hair gift voucher! Download the PDF voucher – ready to print or forward – here:',
    download: 'Download the voucher (PDF)',
    keep: 'The link works for as long as the voucher is valid – keep this email.',
    details: 'Voucher details',
    paper: 'Printed voucher',
    visit: 'Your visit',
    number: 'Voucher number',
    valid: 'Valid until',
    what: 'The voucher covers',
    amount: (a) => `${a} zł to be used for any services at the clinic`,
    pickup: `The printed voucher in gift packaging is waiting for you at the clinic (${site.address}). Please contact the clinic to arrange the pickup: ${PHONE} or ${site.email}.`,
    locker: (o) => `We will send the printed voucher in gift packaging to the InPost parcel locker ${o.locker} within 2 business days, addressed to ${o.recipientName}. InPost will send the pickup code by text message to ${o.phone} and by e-mail to ${o.recipientEmail}.`,
    booking: 'Book a visit via Booksy or by phone, giving the voucher number.',
    terms: (url) => `The purchase is subject to our terms: ${url}\nYou may withdraw within 14 days of purchase if the voucher has not been used – just write to ${site.email} with the voucher number.`,
    bye: ['Kind regards', 'Natalia Kuklińska', 'Trichologist · Hair & Hair'],
  },
};

const what = (order) =>
  order.amount ? [(T[order.locale] || T.pl).amount(order.amount)] : lines(order, catalog).map((l) => `${l.qty > 1 ? `${l.qty} × ` : ''}${l.name} – ${l.price * l.qty} zł`);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const linkify = (html) => html.replace(/https?:\/\/[^\s<]+/g, (u) => `<a href="${u}" style="color:#a88b7e">${u}</a>`);

// kolory i kontakt jak na stronie (src/assets/css/mellis.css)
const C = { text: '#27252a', gray: '#89868d', base: '#c7aca0', accent: '#a88b7e', extra: '#fcf5f5', border: '#f0e8e8' };
const FONT = 'font-family:Manrope,Helvetica,Arial,sans-serif;';
const SERIF = "font-family:'Libre Baskerville',Georgia,'Times New Roman',serif;";
const html = (s) => linkify(esc(s)).replace(/\n/g, '<br>');

// bloki: 'tekst' | { h } tytuł | { label } nagłówek sekcji | { small } drobny druk | { sign: [...] } podpis
//        | { button, url } | { rows: [[etykieta, wartość]] }
function toText(b) {
  if (typeof b === 'string') return b;
  if (b.h) return b.h.toUpperCase();
  if (b.label) return `— ${b.label} —`;
  if (b.small) return b.small;
  if (b.sign) return b.sign.join('\n');
  if (b.button) return `${b.button}\n${b.url}`;
  return b.rows.map(([k, v]) => `${k}:${v.includes('\n') ? '\n' : ' '}${v}`).join('\n');
}

function toHtml(b) {
  if (typeof b === 'string') return `<p style="margin:0 0 16px;${FONT}font-size:15px;line-height:1.7;color:${C.text}">${html(b)}</p>`;
  if (b.h) return `<h1 style="margin:0 0 24px;${SERIF}font-size:26px;line-height:1.3;font-weight:normal;color:${C.text}">${esc(b.h)}</h1>`;
  if (b.label)
    return `<p style="margin:32px 0 12px;${FONT}font-size:11px;line-height:1.4;font-weight:bold;letter-spacing:.2em;text-transform:uppercase;color:${C.accent}">${esc(b.label)}</p>`;
  if (b.small) return `<p style="margin:24px 0 0;${FONT}font-size:12px;line-height:1.7;color:${C.gray}">${html(b.small)}</p>`;
  if (b.sign) {
    const [hello, name, role] = b.sign.map(esc);
    return `<p style="margin:32px 0 0;${SERIF}font-size:15px;font-style:italic;line-height:1.6;color:${C.text}">${hello}<br><span style="font-size:20px;font-style:normal">${name}</span><br><span style="${FONT}font-size:11px;font-style:normal;letter-spacing:.15em;text-transform:uppercase;color:${C.gray}">${role}</span></p>`;
  }
  if (b.button)
    return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:4px 0 24px"><tr><td style="background:${C.text}"><a href="${esc(b.url)}" style="display:inline-block;padding:14px 28px;${FONT}font-size:14px;font-weight:bold;letter-spacing:.08em;text-transform:uppercase;color:#ffffff;text-decoration:none">${esc(b.button)}</a></td></tr></table>`;
  const rows = b.rows
    .map(([k, v]) => `<tr><td style="padding:7px 0;${FONT}font-size:13px;line-height:1.5;color:${C.gray};vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:7px 0 7px 20px;${SERIF}font-size:15px;line-height:1.5;color:${C.text}">${html(v)}</td></tr>`)
    .join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 16px;background:${C.extra};border-left:3px solid ${C.base}"><tr><td class="hh-box" style="padding:16px 22px"><table role="presentation" cellpadding="0" cellspacing="0">${rows}</table></td></tr></table>`;
}

// lang i <title> – filtry antyspamowe oceniają też poprawność samego HTML
const layout = (body, subject, lang) => `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title>
<link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital@0;1&family=Manrope:wght@400;700&display=swap" rel="stylesheet">
<style>@media (max-width:480px){.hh-body{padding:28px 20px 24px!important}.hh-box{padding:12px 14px!important}}</style></head>
<body style="margin:0;padding:0;background:${C.extra}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.extra}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid ${C.border}">
<tr><td align="center" style="padding:28px 24px 20px;border-bottom:1px solid ${C.border}"><a href="${site.siteUrl}"><img src="${site.siteUrl}/assets/images/logo/logo-email.png" width="220" height="87" alt="Hair &amp; Hair – gabinet trychologiczny" style="display:block;border:0"></a></td></tr>
<tr><td class="hh-body" style="padding:40px 40px 32px">${body}</td></tr>
<tr><td align="center" style="padding:20px 24px 28px;border-top:1px solid ${C.border};${FONT}font-size:12px;line-height:1.7;color:${C.gray}">
Hair &amp; Hair – gabinet trychologiczny<br>${esc(site.address)}<br>
<a href="tel:${site.phone}" style="color:${C.gray}">${PHONE}</a> · <a href="mailto:${site.email}" style="color:${C.gray}">${site.email}</a><br>
<a href="${site.siteUrl}" style="color:${C.gray}">hairandhair.pl</a> · <a href="${site.links.instagram}" style="color:${C.gray}">Instagram</a>
</td></tr>
</table></td></tr></table></body></html>`;

function message({ from, to, replyTo, subject, blocks, lang = 'pl' }) {
  return {
    from,
    to: [to],
    reply_to: replyTo,
    subject,
    text: blocks.map(toText).join('\n\n'),
    html: layout(blocks.map(toHtml).join('\n'), subject, lang),
  };
}

export function buyerEmail(order, voucher, env) {
  const t = T[order.locale] || T.pl;
  const paper = { pickup: t.pickup, locker: t.locker(order) }[order.delivery];
  const blocks = [
    { h: t.title },
    t.hello,
    t.thanks,
    { button: t.download, url: voucher.link },
    t.keep,
    { label: t.details },
    { rows: [[t.number, voucher.number], [t.valid, date(voucher.validUntil)], [t.what, what(order).join('\n')]] },
    paper && { label: t.paper },
    paper,
    { label: t.visit },
    t.booking,
    { sign: t.bye },
    { small: t.terms(`${site.siteUrl}${order.locale === 'en' ? '/en' : ''}/terms/`) },
  ].filter(Boolean);
  // bez Reply-To: adres z Gmaila przy nadawcy @hairandhair.pl to dla SpamAssassina FREEMAIL_FORGED_REPLYTO (−2,5 pkt);
  // kontakt do gabinetu jest w treści i stopce
  return message({ from: env.FROM_EMAIL, to: voucher.email, subject: t.subject(voucher.number), blocks, lang: order.locale === 'en' ? 'en' : 'pl' });
}

// Kopia dla gabinetu – zawsze po polsku, z tym, co trzeba zrobić (wydruk, wysyłka).
export function clinicEmail(order, voucher, env) {
  const todo = { pickup: 'ODBIÓR W GABINECIE – wydrukuj voucher (link niżej), klient skontaktuje się w sprawie odbioru', locker: 'PACZKOMAT – wydrukuj voucher (link niżej) i wyślij' }[order.delivery];
  const gift = [['Dla', order.to], ['Od', order.from], ['Dedykacja', order.message]].filter(([, v]) => v);
  const blocks = [
    { h: `Nowy voucher – ${pln(order.paid)}` },
    todo && `Do zrobienia: ${todo}`,
    order.delivery === 'locker' && { label: 'Wysyłka' },
    order.delivery === 'locker' && { rows: [['Paczkomat', order.locker], ['Odbiorca', order.recipientName], ['E-mail odbiorcy', order.recipientEmail], ['Telefon odbiorcy', order.phone]] },
    { label: 'Zamówienie' },
    { rows: [['Numer', voucher.number], ['Kupujący', voucher.email], ['Język', order.locale], ['Ważny do', date(voucher.validUntil)], ['Wartość vouchera', `${order.value} zł`], ['Voucher obejmuje', what({ ...order, locale: 'pl' }).join('\n')]] },
    gift.length && { label: 'Na voucherze' },
    gift.length && { rows: gift },
    { button: 'Voucher – PDF do wydruku', url: voucher.link },
    { small: 'Ten sam link klient dostał e-mailem. Rejestr i oznaczanie wykorzystania: panel vouchera (adres w zakładkach gabinetu).' },
  ].filter(Boolean);
  const tag = { pickup: ' – odbiór w gabinecie', locker: ' – Paczkomat' }[order.delivery] || '';
  return message({ from: env.FROM_EMAIL, to: env.CLINIC_EMAIL, replyTo: voucher.email, subject: `Nowy voucher ${voucher.number} – ${pln(order.paid)}${tag}`, blocks });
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
