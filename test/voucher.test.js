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
  assert.equal(total({ items: { c0: 1, t0: 2 } }, catalog), 250 + 2 * 220);
  assert.equal(total({ amount: 300 }, catalog), 300);
});

test('kod zamówienia: tam i z powrotem, z polskimi znakami', () => {
  const order = { locale: 'pl', items: { c0: 1, h2: 2 }, to: 'Zośka', from: 'Łukasz', message: 'Wszystkiego najlepszego! „Dbaj o siebie”', delivery: 'locker', locker: 'KRA249M', phone: '+48600100200' };
  assert.deepEqual(decode(encode(order), catalog, minAmount), order);
  assert.match(encode(order), /^[A-Za-z0-9_-]+$/);
});

test('kod zamówienia: odrzuca śmieci i podrobione wartości', () => {
  assert.equal(decode('nie-kod!!', catalog, minAmount), null);
  assert.equal(decode(encode({ items: { x9: 1 } }), catalog, minAmount), null); // nieznana usługa
  assert.equal(decode(encode({ items: { c0: 99 } }), catalog, minAmount), null); // za dużo
  assert.equal(decode(encode({ items: { c0: 1.5 } }), catalog, minAmount), null);
  assert.equal(decode(encode({ items: {} }), catalog, minAmount), null);
  assert.equal(decode(encode({ amount: 150 }), catalog, minAmount), null); // poniżej minimum
  assert.equal(decode(encode({ items: { c1: 1 } }), catalog, minAmount), null); // kontrolna – nie na voucher
  assert.equal(decode(encode({ amount: 300, message: 'x'.repeat(500) }), catalog, minAmount).message.length, 200);
  assert.equal(decode(encode({ amount: 300, delivery: 'dron' }), catalog, minAmount).delivery, undefined);
  assert.equal(decode(encode({ amount: 300, delivery: 'locker', locker: 'KRA249M' }), catalog, minAmount), null); // bez telefonu
  assert.equal(decode(encode({ amount: 300, delivery: 'locker', locker: '<b>', phone: '+48600100200' }), catalog, minAmount), null);
});

test('mail z zamówieniem zawiera listę, sumę i kod', () => {
  const order = { locale: 'pl', items: { c0: 1, t0: 2 }, to: 'Ania' };
  const { subject, body } = orderEmail(order, catalog);
  assert.match(subject, /690 zł/);
  assert.match(body, /2 × .* – 440 zł/);
  assert.match(body, /Dla: Ania/);
  assert.ok(body.includes(encode(order)));
});

test('dostawa: odbiór w gabinecie gratis, Paczkomat z dopłatą (wartość vouchera bez zmian)', () => {
  const locker = { locale: 'pl', amount: 300, delivery: 'locker', locker: 'KRA249M', phone: '+48600100200' };
  assert.equal(total(locker, catalog), 300);
  assert.equal(toPay(locker, catalog, 15), 315);
  assert.equal(toPay({ amount: 300, delivery: 'pickup' }, catalog, 15), 300);
  const { subject, body } = orderEmail(locker, catalog, 15);
  assert.match(subject, /315 zł/);
  assert.match(body, /Paczkomatu: KRA249M, Telefon: \+48600100200 – 15 zł/);
  assert.match(body, /opakowaniu prezentowym – gratis/);
  assert.match(orderEmail({ amount: 300, delivery: 'pickup' }, catalog, 15).body, /Odbiór w gabinecie/);
});

test('telefon: polskie komórkowe w różnych zapisach', () => {
  assert.equal(normalizePhone('600 100 200'), '+48600100200');
  assert.equal(normalizePhone('+48 600-100-200'), '+48600100200');
  assert.equal(normalizePhone('0048600100200'), '+48600100200');
  assert.equal(normalizePhone('12345'), null);
  assert.equal(normalizePhone('+49 600100200'), null);
});
