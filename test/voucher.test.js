import { test } from 'node:test';
import assert from 'node:assert/strict';
import shop from '../src/_data/shop.js';
import { total, toPay, normalizePhone, encode, decode, orderEmail } from '../src/assets/js/voucher.js';

const { catalog, minAmount } = shop.vouchers;

test('katalog z cennika: najniższa cena to minimum vouchera kwotowego', () => {
  const ids = catalog.flatMap((g) => g.items).map((i) => i.id);
  assert.equal(minAmount, 200); // c1/c3 (konsultacje kontrolne, 150/100 zł) nie są na voucher
  assert.ok(!ids.includes('c1') && !ids.includes('c3'));
  assert.equal(catalog.flatMap((g) => g.items).find((i) => i.id === 'c0').price, 250);
});

test('suma: usługi × ilość albo kwota', () => {
  assert.equal(total({ items: { c0: 1, t0: 1 } }, catalog), 250 + 220);
  assert.equal(total({ amount: 300 }, catalog), 300);
});

test('kod zamówienia: tam i z powrotem, z polskimi znakami', () => {
  const order = { locale: 'pl', items: { c0: 1, h2: 1 }, to: 'Zośka', from: 'Łukasz', message: 'Wszystkiego najlepszego! „Dbaj o siebie”', delivery: 'locker', locker: 'KRA249M', recipientName: 'Anna Kowalska', recipientEmail: 'anna@example.com', phone: '+48600100200' };
  assert.deepEqual(decode(encode(order), catalog, minAmount), order);
  assert.match(encode(order), /^[A-Za-z0-9_-]+$/);
});

test('kod zamówienia: odrzuca śmieci i podrobione wartości', () => {
  assert.equal(decode('nie-kod!!', catalog, minAmount), null);
  assert.equal(decode(encode({ items: { x9: 1 } }), catalog, minAmount), null); // nieznana usługa
  assert.equal(decode(encode({ items: { c0: 2 } }), catalog, minAmount), null); // ta sama usługa dwa razy
  assert.equal(decode(encode({ items: { c0: 1.5 } }), catalog, minAmount), null);
  assert.equal(decode(encode({ items: {} }), catalog, minAmount), null);
  assert.equal(decode(encode({ amount: 150 }), catalog, minAmount), null); // poniżej minimum
  assert.equal(decode(encode({ items: { c1: 1 } }), catalog, minAmount), null); // kontrolna – nie na voucher
  assert.equal(decode(encode({ amount: 300, message: 'x'.repeat(500) }), catalog, minAmount).message.length, 200);
  assert.equal(decode(encode({ amount: 300, delivery: 'dron' }), catalog, minAmount).delivery, undefined);
  const lk = { amount: 300, delivery: 'locker', locker: 'KRA249M', recipientName: 'Anna Kowalska', recipientEmail: 'anna@example.com', phone: '+48600100200' };
  assert.ok(decode(encode(lk), catalog, minAmount));
  assert.equal(decode(encode({ ...lk, phone: undefined }), catalog, minAmount), null); // bez telefonu
  assert.equal(decode(encode({ ...lk, locker: '<b>' }), catalog, minAmount), null);
  assert.equal(decode(encode({ ...lk, recipientName: 'Anna' }), catalog, minAmount), null); // samo imię – InPost wymaga nazwiska
  assert.equal(decode(encode({ ...lk, recipientEmail: 'anna@' }), catalog, minAmount), null);
  assert.equal(decode(encode({ ...lk, recipientEmail: undefined }), catalog, minAmount), null);
});

test('mail z zamówieniem zawiera listę, sumę i kod', () => {
  const order = { locale: 'pl', items: { c0: 1, t0: 1 }, to: 'Ania' };
  const { subject, body } = orderEmail(order, catalog);
  assert.match(subject, /470 zł/);
  assert.match(body, /1 × .* – 220 zł/);
  assert.match(body, /Dla: Ania/);
  assert.ok(body.includes(encode(order)));
});

test('dostawa: odbiór w gabinecie gratis, Paczkomat z dopłatą (wartość vouchera bez zmian)', () => {
  const locker = { locale: 'pl', amount: 300, delivery: 'locker', locker: 'KRA249M', recipientName: 'Anna Kowalska', recipientEmail: 'anna@example.com', phone: '+48600100200' };
  assert.equal(total(locker, catalog), 300);
  assert.equal(toPay(locker, catalog, 16.99), 316.99);
  assert.equal(toPay({ amount: 470, delivery: 'locker' }, catalog, 16.99), 486.99); // bez błędów zaokrągleń
  assert.equal(toPay({ amount: 300, delivery: 'pickup' }, catalog, 16.99), 300);
  const { subject, body } = orderEmail(locker, catalog, 16.99);
  assert.match(subject, /316,99 zł/);
  assert.match(body, /Paczkomatu: KRA249M – 16,99 zł/);
  assert.match(body, /Odbiorca: Anna Kowalska, E-mail: anna@example\.com, Telefon: \+48600100200/);
  assert.match(body, /opakowaniu prezentowym – gratis/);
  assert.match(orderEmail({ amount: 300, delivery: 'pickup' }, catalog, 16.99).body, /Odbiór w gabinecie/);
});

test('telefon: polskie komórkowe w różnych zapisach', () => {
  assert.equal(normalizePhone('600 100 200'), '+48600100200');
  assert.equal(normalizePhone('+48 600-100-200'), '+48600100200');
  assert.equal(normalizePhone('0048600100200'), '+48600100200');
  assert.equal(normalizePhone('12345'), null);
  assert.equal(normalizePhone('+49 600100200'), null);
});

test('Strona vouchera: skrypt się wczytuje (błąd składni = wieczne „Wczytuję…”)', async () => {
  const { initVoucherPage } = await import('../src/assets/js/voucher-page.js');
  assert.equal(typeof initVoucherPage, 'function');
});
