// Serwer voucherów Hair & Hair (Cloudflare Worker). Instrukcja: ../../SHOP_SETUP.md
//   POST /checkout        { code } z kreatora → voucher „pending” w D1 → sesja Stripe Checkout → { url }
//   POST /stripe/webhook  po płatności: maile z linkiem do vouchera (klient, gabinet) → voucher „active”
//   GET  /voucher?n=&t=   dane opłaconego vouchera dla strony, która generuje PDF w przeglądarce
//   ADMIN_PATH            panel „Sprawdź voucher” – tajny adres (sekret ADMIN_PATH) + hasło ADMIN_PASSWORD
// PDF powstaje w przeglądarce (src/assets/js/voucher-pdf.js), więc Worker mieści się w darmowym planie (10 ms CPU).

import { parseOrder, voucherNumber, voucherToken, voucherLink, validUntil, checkoutParams } from './order.js';
import { createCheckoutSession, verifyStripeSignature, timingSafeEqual } from './stripe.js';
import { buyerEmail, clinicEmail, sendEmail } from './email.js';
import { admin } from './admin.js';
import { validMonths } from '../../lib/voucher-catalog.js';
import { warsawDate } from '../../src/assets/js/voucher.js';

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', ...headers } });

function cors(request, env) {
  const origin = request.headers.get('Origin');
  const allowed = origin === env.SITE_URL || /^http:\/\/localhost:\d+$/.test(origin || ''); // localhost = `npm run dev` strony
  return allowed ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' } : {};
}

async function checkout(request, env) {
  const headers = cors(request, env);
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
  const { code } = await request.json().catch(() => ({}));
  const order = parseOrder(code);
  if (!order) return json({ error: 'invalid' }, 400, headers);

  // ponytail: kolizja numeru ~1 na 10^12 – INSERT po prostu się nie uda (500), bez pętli ponawiania
  const number = voucherNumber();
  await env.DB.prepare(
    'INSERT INTO vouchers (number, token, status, code, locale, value, paid, delivery, locker, phone, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
  )
    .bind(number, voucherToken(), 'pending', code, order.locale, order.value, order.paid, order.delivery ?? null, order.locker ?? null, order.phone ?? null, new Date().toISOString())
    .run();

  // Lokalny test bez konta Stripe (.dev.vars: FAKE_PAYMENTS=true): od razu „opłacone” i przejście na stronę vouchera.
  // Działa tylko przy SITE_URL na localhost – na produkcji nie da się tego włączyć przez pomyłkę.
  if (env.FAKE_PAYMENTS === 'true' && env.SITE_URL.startsWith('http://localhost')) {
    const row = await env.DB.prepare('SELECT * FROM vouchers WHERE number = ?').bind(number).first();
    await activate(row, env, { email: 'test@example.com', paidAt: new Date(), sessionId: 'fake' });
    return json({ url: voucherLink(env.SITE_URL, row) }, 200, headers);
  }

  const session = await createCheckoutSession(checkoutParams(order, { number, siteUrl: env.SITE_URL }), env.STRIPE_SECRET_KEY);
  await env.DB.prepare('UPDATE vouchers SET session_id = ? WHERE number = ?').bind(session.id, number).run();
  return json({ url: session.url }, 200, headers);
}

// Wysyła maile z linkiem do vouchera. Wspólne dla webhooka i „wyślij ponownie” w panelu.
export async function sendVoucher(row, env, { clinicCopy = true } = {}) {
  const order = { ...parseOrder(row.code), value: row.value, paid: row.paid };
  const voucher = { number: row.number, validUntil: row.valid_until, email: row.email, link: voucherLink(env.SITE_URL, row) };
  await sendEmail(buyerEmail(order, voucher, env), env.RESEND_API_KEY);
  if (clinicCopy) await sendEmail(clinicEmail(order, { ...voucher, link: voucherLink(env.SITE_URL, { ...row, locale: 'pl' }) }, env), env.RESEND_API_KEY);
}

// Dane do PDF – tylko to, co jest na voucherze (bez e-maila i telefonu kupującego), tylko po płatności i z kluczem.
async function voucherData(request, env) {
  const headers = cors(request, env);
  const url = new URL(request.url);
  const row = await env.DB.prepare('SELECT * FROM vouchers WHERE number = ?').bind(url.searchParams.get('n') || '').first();
  if (!row || row.status === 'pending' || !timingSafeEqual(row.token, url.searchParams.get('t') || '')) return json({ error: 'not found' }, 404, headers);
  const { locale, items, amount, to, from, message } = parseOrder(row.code);
  const expired = row.status === 'active' && row.valid_until < warsawDate();
  return json(
    { number: row.number, validUntil: row.valid_until, value: row.value, status: expired ? 'expired' : row.status, order: { locale, items, amount, to, from, message } },
    200,
    headers
  );
}

async function webhook(request, env) {
  const payload = await request.text();
  if (!(await verifyStripeSignature(payload, request.headers.get('Stripe-Signature'), env.STRIPE_WEBHOOK_SECRET))) {
    return new Response('bad signature', { status: 400 });
  }
  const event = JSON.parse(payload);
  const session = event.data?.object;
  const paidNow =
    (event.type === 'checkout.session.completed' && session.payment_status === 'paid') || event.type === 'checkout.session.async_payment_succeeded';
  if (!paidNow) return new Response('ignored');

  const number = session.metadata?.number;
  const row = await env.DB.prepare('SELECT * FROM vouchers WHERE number = ?').bind(number).first();
  if (!row) return new Response('unknown voucher'); // nie nasz voucher (np. inna sprzedaż na tym koncie) – 200, żeby Stripe nie ponawiał
  if (row.status !== 'pending') return new Response('already processed'); // ponowione zdarzenie – bez drugiego maila

  await activate(row, env, { email: session.customer_details?.email, paidAt: new Date(event.created * 1000), sessionId: session.id });
  return new Response('ok');
}

// Opłacony voucher: ważność, maile, status „active”.
// Najpierw maile, potem „active”: gdy Resend zawiedzie → 500 → Stripe ponowi, voucher dalej „pending”.
// ponytail: gdy padnie dopiero mail do gabinetu, kupujący przy ponowieniu dostanie maila drugi raz – akceptowalne
async function activate(row, env, { email, paidAt, sessionId }) {
  Object.assign(row, { email, valid_until: validUntil(paidAt, validMonths) });
  await sendVoucher(row, env);
  await env.DB.prepare(
    "UPDATE vouchers SET status = 'active', email = ?, paid_at = ?, valid_until = ?, session_id = ? WHERE number = ? AND status = 'pending'"
  )
    .bind(email, paidAt.toISOString(), row.valid_until, sessionId, row.number)
    .run();
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    try {
      if (pathname === '/checkout' && ['POST', 'OPTIONS'].includes(request.method)) return await checkout(request, env);
      if (pathname === '/stripe/webhook' && request.method === 'POST') return await webhook(request, env);
      if (pathname === '/voucher' && request.method === 'GET') return await voucherData(request, env);
      // adres panelu jest tajny (sekret ADMIN_PATH, np. /panel-x7k2…) – bez niego panel jest wyłączony
      // wyrozumiale: bez „/” na początku, ze spacją albo „/” na końcu – i tak zadziała
      const adminPath = env.ADMIN_PATH && `/${env.ADMIN_PATH.trim().replace(/^\/+|\/+$/g, '')}`;
      if (adminPath?.length > 8 && (pathname === adminPath || pathname.startsWith(adminPath + '/'))) return await admin(request, { ...env, ADMIN_PATH: adminPath }, sendVoucher);
      return new Response('Hair & Hair – vouchery', { status: 404 });
    } catch (err) {
      console.error(err);
      return json({ error: 'server' }, 500, cors(request, env));
    }
  },
};
