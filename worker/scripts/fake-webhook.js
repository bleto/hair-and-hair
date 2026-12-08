// Lokalny test bez Stripe: udaje webhook „zapłacono” dla vouchera, który jest już w lokalnej bazie jako „pending”.
// Użycie (w katalogu worker/, przy działającym `npm run dev`):  node scripts/fake-webhook.js HH-XXXX-XXXX
// Sekret webhooka czyta z .dev.vars. Maile bez RESEND_API_KEY lądują w logu `npm run dev`.
import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';

const [number] = process.argv.slice(2);
const secret = /STRIPE_WEBHOOK_SECRET=(.*)/.exec(readFileSync('.dev.vars', 'utf8'))[1].trim();
const event = {
  type: 'checkout.session.completed',
  created: Math.floor(Date.now() / 1000),
  data: { object: { id: 'cs_test_lokalny', payment_status: 'paid', metadata: { number }, customer_details: { email: 'kupujacy@example.com' } } },
};
const body = JSON.stringify(event);
const t = Math.floor(Date.now() / 1000);
const sig = createHmac('sha256', secret).update(`${t}.${body}`).digest('hex');
const res = await fetch('http://localhost:8787/stripe/webhook', { method: 'POST', body, headers: { 'Stripe-Signature': `t=${t},v1=${sig}` } }).catch(() => {
  console.error('Serwer voucherów nie działa na http://localhost:8787 – uruchom w katalogu worker/: npm run dev');
  process.exit(1);
});
console.log(res.status, await res.text()); // 200 ok = opłacony; already processed = był już opłacony; unknown voucher = nie ma takiego numeru
