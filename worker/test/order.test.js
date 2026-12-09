import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { voucherNumber, voucherToken, voucherLink, validUntil, checkoutParams, parseOrder } from '../src/order.js';
import { verifyStripeSignature } from '../src/stripe.js';
import { encode } from '../../src/assets/js/voucher.js';

test('numer vouchera: HH-XXXX-XXXX bez mylących znaków, za każdym razem inny', () => {
  const n = voucherNumber();
  assert.match(n, /^HH-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/);
  assert.notEqual(voucherNumber(), n);
});

test('link do PDF: losowy klucz 128 bit po #, strona w języku zamówienia', () => {
  const t = voucherToken();
  assert.match(t, /^[A-Za-z0-9_-]{22}$/);
  assert.notEqual(voucherToken(), t);
  assert.equal(voucherLink('https://hairandhair.pl', { locale: 'en', number: 'HH-AAAA-BBBB', token: t }), `https://hairandhair.pl/en/shop/vouchers/voucher/#HH-AAAA-BBBB.${t}`);
  assert.equal(voucherLink('https://hairandhair.pl', { locale: 'pl', number: 'HH-AAAA-BBBB', token: t }), `https://hairandhair.pl/shop/vouchers/voucher/#HH-AAAA-BBBB.${t}`);
});

test('ważność: N miesięcy od dnia płatności', () => {
  assert.equal(validUntil(new Date('2026-12-07T15:00:00Z'), 6), '2027-06-07');
  assert.equal(validUntil(new Date('2026-08-31T10:00:00Z'), 6), '2027-02-28'); // koniec miesiąca
  assert.equal(validUntil(new Date('2026-12-07T23:30:00Z'), 6), '2027-06-08'); // 00:30 w Polsce = już 8 grudnia
});

test('zamówienie z przeglądarki: cena liczona na serwerze, śmieci odrzucone', () => {
  const o = parseOrder(encode({ locale: 'pl', items: { t0: 1 }, delivery: 'locker', locker: 'KRA01M', recipientName: 'Anna Kowalska', recipientEmail: 'anna@example.com', phone: '+48600100200' }));
  assert.equal(o.value, 220);
  assert.equal(o.paid, 236.99);
  assert.equal(parseOrder(encode({ items: { c1: 1 } })), null); // konsultacja kontrolna – nie na voucher
  assert.equal(parseOrder(encode({ amount: 10 })), null);
  assert.equal(parseOrder('śmieci'), null);
});

test('sesja Stripe: pozycje w groszach, wysyłka osobno, adresy zależne od języka', () => {
  const o = parseOrder(encode({ locale: 'en', items: { t0: 1 }, delivery: 'locker', locker: 'KRA01M', recipientName: 'Anna Kowalska', recipientEmail: 'anna@example.com', phone: '+48600100200' }));
  const p = checkoutParams(o, { number: 'HH-AAAA-BBBB', siteUrl: 'https://hairandhair.pl' });
  assert.equal(p.get('mode'), 'payment');
  assert.equal(p.get('locale'), 'en');
  assert.equal(p.get('line_items[0][price_data][currency]'), 'pln');
  assert.equal(p.get('line_items[0][price_data][unit_amount]'), '22000');
  assert.equal(p.get('line_items[1][price_data][unit_amount]'), '1699'); // 16,99 zł – zaokrąglone do grosza
  assert.equal(p.get('metadata[number]'), 'HH-AAAA-BBBB');
  assert.equal(p.get('client_reference_id'), 'HH-AAAA-BBBB');
  assert.equal(p.get('consent_collection[terms_of_service]'), 'required');
  assert.equal(p.get('success_url'), 'https://hairandhair.pl/en/shop/vouchers/thanks/');
  assert.equal(p.get('cancel_url'), 'https://hairandhair.pl/en/shop/vouchers/#kreator');
  const pl = checkoutParams(parseOrder(encode({ locale: 'pl', amount: 300 })), { number: 'HH-AAAA-BBBB', siteUrl: 'https://hairandhair.pl' });
  assert.equal(pl.get('success_url'), 'https://hairandhair.pl/shop/vouchers/thanks/');
  assert.equal(pl.get('line_items[1][price_data][unit_amount]'), null); // bez wysyłki
});

const sign = (payload, secret, t) => `t=${t},v1=${createHmac('sha256', secret).update(`${t}.${payload}`).digest('hex')}`;

test('webhook Stripe: przyjmuje tylko poprawny, świeży podpis', async () => {
  const secret = 'whsec_test';
  const body = '{"type":"checkout.session.completed"}';
  const now = 1_800_000_000;
  assert.equal(await verifyStripeSignature(body, sign(body, secret, now), secret, now + 10), true);
  assert.equal(await verifyStripeSignature(body + ' ', sign(body, secret, now), secret, now), false); // zmieniona treść
  assert.equal(await verifyStripeSignature(body, sign(body, 'inny', now), secret, now), false); // obcy sekret
  assert.equal(await verifyStripeSignature(body, sign(body, secret, now - 301), secret, now), false); // za stary
  assert.equal(await verifyStripeSignature(body, '', secret, now), false);
});
