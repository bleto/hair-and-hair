// Zamówienie vouchera po stronie serwera: walidacja kodu z kreatora, ceny, numer, ważność, parametry Stripe Checkout.
// Ceny wyłącznie z lib/voucher-catalog.js – kwotom z przeglądarki nie ufamy.

import { decode, total, toPay, lines, validUntil } from '../../src/assets/js/voucher.js';
import { catalog, minAmount, lockerPrice } from '../../lib/voucher-catalog.js';

export { catalog, lockerPrice, validUntil };

const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // bez 0/O/1/I – łatwo podyktować przez telefon

export function voucherNumber() {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  const chars = [...bytes].map((b) => ALPHABET[b % ALPHABET.length]).join(''); // 256 % 32 = 0 → równy rozkład
  return `HH-${chars.slice(0, 4)}-${chars.slice(4)}`;
}

// Klucz w linku do PDF: 128 bitów losowości, base64url
export function voucherToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// Strona, na której przeglądarka kupującego generuje PDF (src/shop-vouchers-voucher.njk).
// Klucz po „#” – przeglądarka nie wysyła go nigdzie poza naszym zapytaniem do /voucher.
export function voucherLink(siteUrl, row) {
  return `${siteUrl}${row.locale === 'en' ? '/en' : ''}/shop/vouchers/voucher/#${row.number}.${row.token}`;
}

// Kod z kreatora → zamówienie z wyliczoną wartością (value) i kwotą do zapłaty (paid), albo null.
export function parseOrder(code) {
  if (typeof code !== 'string' || code.length > 4000) return null;
  const order = decode(code, catalog, minAmount);
  if (!order) return null;
  return { ...order, code, value: total(order, catalog), paid: toPay(order, catalog, lockerPrice) };
}

const PRODUCT = {
  pl: { name: 'Voucher podarunkowy Hair & Hair', amount: 'Voucher kwotowy', pickup: 'voucher papierowy – odbiór w gabinecie', locker: 'Wysyłka vouchera do Paczkomatu InPost' },
  en: { name: 'Hair & Hair gift voucher', amount: 'Amount voucher', pickup: 'printed voucher – collect at the clinic', locker: 'Voucher shipping to InPost parcel locker' },
};

export function describe(order) {
  const t = PRODUCT[order.locale] || PRODUCT.pl;
  const what = order.amount ? `${t.amount} ${order.amount} zł` : lines(order, catalog).map((l) => `${l.qty} × ${l.name}`).join(', ');
  return order.delivery === 'pickup' ? `${what} + ${t.pickup}` : what;
}

export function checkoutParams(order, { number, siteUrl }) {
  const t = PRODUCT[order.locale] || PRODUCT.pl;
  const base = `${siteUrl}${order.locale === 'en' ? '/en' : ''}/shop/vouchers/`;
  const p = new URLSearchParams({
    mode: 'payment',
    locale: order.locale,
    client_reference_id: number,
    'metadata[number]': number,
    'payment_intent_data[metadata][number]': number,
    'payment_intent_data[description]': `${t.name} ${number}`,
    'consent_collection[terms_of_service]': 'required', // wymaga adresu regulaminu w ustawieniach Stripe
    success_url: `${base}thanks/`,
    cancel_url: `${base}#kreator`,
  });
  const item = (i, name, description, zl) => {
    p.set(`line_items[${i}][quantity]`, '1');
    p.set(`line_items[${i}][price_data][currency]`, 'pln');
    p.set(`line_items[${i}][price_data][unit_amount]`, String(Math.round(zl * 100))); // 16.99 * 100 = 1698.9999…
    p.set(`line_items[${i}][price_data][product_data][name]`, name);
    if (description) p.set(`line_items[${i}][price_data][product_data][description]`, description.slice(0, 500));
  };
  item(0, t.name, describe(order), order.value);
  if (order.delivery === 'locker') item(1, t.locker, `${order.locker}`, lockerPrice);
  return p;
}
