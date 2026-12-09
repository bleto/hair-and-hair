import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buyerEmail, clinicEmail } from '../src/email.js';

const env = { FROM_EMAIL: 'Hair & Hair <vouchery@hairandhair.pl>', CLINIC_EMAIL: 'gabinet@example.com' };
const voucher = { number: 'HH-7K3M-Q9P2', validUntil: '2027-06-07', email: 'kupujacy@example.com', link: 'https://hairandhair.pl/shop/vouchers/voucher/#HH-7K3M-Q9P2.abc_DEF-123' };

test('mail do kupującego: numer, ważność, link do PDF, bez Reply-To z Gmaila', () => {
  const order = { locale: 'pl', items: { t0: 1 }, value: 220, paid: 220 };
  const m = buyerEmail(order, voucher, env);
  assert.deepEqual(m.to, ['kupujacy@example.com']);
  assert.equal(m.reply_to, undefined);
  assert.match(m.subject, /HH-7K3M-Q9P2/);
  assert.match(m.text, /07\.06\.2027/);
  assert.match(m.text, /Zabieg Trychologiczny/);
  assert.ok(m.text.includes(voucher.link));
  assert.ok(m.html.includes(`<a href="${voucher.link}"`)); // przycisk „Pobierz voucher”
  assert.ok(m.html.includes('/assets/images/logo/logo-email.png'));
  assert.equal(m.attachments, undefined);
  assert.match(m.text, /regulaminowi: https:\/\/hairandhair\.pl\/terms\/\nMożesz odstąpić/);
  assert.match(m.text, /napisać na kontakt@hairandhair\.pl/);
});

test('mail do kupującego: odbiór w gabinecie / Paczkomat / po angielsku', () => {
  assert.match(buyerEmail({ locale: 'pl', amount: 300, value: 300, paid: 300, delivery: 'pickup' }, voucher, env).text, /Skontaktuj się z gabinetem/);
  const locker = buyerEmail({ locale: 'pl', amount: 300, value: 300, paid: 316.99, delivery: 'locker', locker: 'KRA01M', recipientName: 'Anna Kowalska', recipientEmail: 'anna@example.com', phone: '+48600100200' }, voucher, env);
  assert.match(locker.text, /Paczkomatu KRA01M/);
  assert.match(locker.text, /\+48600100200/);
  assert.match(locker.text, /Anna Kowalska.*anna@example\.com/s);
  assert.match(buyerEmail({ locale: 'en', amount: 300, value: 300, paid: 300 }, voucher, env).subject, /gift voucher/);
});

test('mail do gabinetu: kto kupił, co, dostawa, dane do nadania paczki', () => {
  const order = { locale: 'en', items: { t0: 2 }, value: 440, paid: 456.99, to: 'Ania', message: 'Sto lat', delivery: 'locker', locker: 'KRA01M', recipientName: 'Anna Kowalska', recipientEmail: 'anna@example.com', phone: '+48600100200' };
  const m = clinicEmail(order, voucher, env);
  assert.deepEqual(m.to, ['gabinet@example.com']);
  assert.equal(m.reply_to, 'kupujacy@example.com');
  assert.match(m.subject, /HH-7K3M-Q9P2.*456,99 zł.*Paczkomat/);
  for (const s of ['kupujacy@example.com', '2 × Zabieg', 'Ania', 'Sto lat', 'KRA01M', 'Anna Kowalska', 'anna@example.com', '+48600100200', '07.06.2027']) assert.ok(m.text.includes(s), s);
  assert.ok(m.text.includes(voucher.link));
});

test('tekst od klienta w HTML jest escapowany', () => {
  const order = { locale: 'pl', amount: 300, value: 300, paid: 300, message: '<script>alert(1)</script>' };
  const m = clinicEmail(order, voucher, env);
  assert.ok(!m.html.includes('<script>'));
  assert.ok(m.html.includes('&lt;script&gt;'));
});
