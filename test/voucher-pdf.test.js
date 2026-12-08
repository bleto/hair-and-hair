import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { PDFDocument, rgb, setCharacterSpacing } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { voucherPdf } from '../src/assets/js/voucher-pdf.js';
import { voucherBackground } from '../src/assets/js/voucher.js';
import { catalog } from '../lib/voucher-catalog.js';

const file = (p) => readFileSync(new URL(`../src/assets/${p}`, import.meta.url));
const assets = {
  PDFDocument, rgb, setCharacterSpacing, fontkit, catalog,
  regular: file('fonts/voucher/Manrope-Regular.ttf'),
  bold: file('fonts/voucher/Manrope-Bold.ttf'),
  serif: file('fonts/voucher/LibreBaskerville-Regular.ttf'),
  italic: file('fonts/voucher/LibreBaskerville-Italic.ttf'),
};
// tło jak w przeglądarce (voucher-page.js)
const pdfFor = (order) => voucherPdf(order, voucher, { ...assets, background: file(`images/vouchers/${voucherBackground(order)}.jpg`) });
const voucher = { number: 'HH-7K3M-Q9P2', validUntil: '2027-06-07' };

test('PDF: jedna strona A5 poziomo, polskie znaki, pełna skala dla typowego vouchera', async () => {
  const order = { locale: 'pl', items: { t0: 1 }, to: 'Zośka', from: 'Łukasz', message: 'Wszystkiego najlepszego! Zadbaj o siebie.' };
  const { pdf, scale } = await pdfFor(order);
  assert.equal(new TextDecoder().decode(pdf.slice(0, 4)), '%PDF');
  const doc = await PDFDocument.load(pdf);
  assert.equal(doc.getPageCount(), 1);
  assert.deepEqual(doc.getPage(0).getSize(), { width: 595.28, height: 419.53 });
  assert.equal(scale, 1);
  if (process.env.SAVE_PDF) writeFileSync(`${process.env.SAVE_PDF}/typowy.pdf`, pdf);
});

test('PDF: dużo usług + długa dedykacja + emoji – zmniejsza tekst, ale się mieści', async () => {
  const order = {
    locale: 'pl',
    items: { t0: 2, t1: 1, t2: 1, t3: 1, c0: 1, c2: 1, h0: 1, h1: 1, h2: 1, h3: 1 },
    to: 'Annę Marię z Krakowa',
    from: 'Kasia, Tomek i cała rodzina',
    message: 'x'.repeat(40) + ' Dziękujemy za wszystko 💛 i życzymy dużo zdrowia, pięknych włosów oraz chwili relaksu tylko dla siebie! ' + 'ą'.repeat(30),
  };
  const { pdf, scale } = await pdfFor(order);
  assert.ok(scale < 1 && scale >= 0.5, `scale ${scale}`);
  assert.equal((await PDFDocument.load(pdf)).getPageCount(), 1);
  if (process.env.SAVE_PDF) writeFileSync(`${process.env.SAVE_PDF}/duzy.pdf`, pdf);
});

test('PDF: voucher kwotowy po angielsku', async () => {
  const { pdf, scale } = await pdfFor({ locale: 'en', amount: 500, to: 'Kate' });
  assert.equal(scale, 1);
  if (process.env.SAVE_PDF) writeFileSync(`${process.env.SAVE_PDF}/kwota-en.pdf`, pdf);
});

test('Tło: Head SPA tylko dla voucherów z samymi usługami Head SPA', async () => {
  assert.equal(voucherBackground({ locale: 'pl', items: { h0: 1, h2: 1 } }), 'voucher-headspa-pl');
  assert.equal(voucherBackground({ locale: 'en', items: { h0: 1 } }), 'voucher-headspa-en');
  assert.equal(voucherBackground({ locale: 'pl', items: { h0: 1, c0: 1 } }), 'voucher-pl');
  assert.equal(voucherBackground({ locale: 'pl', amount: 300 }), 'voucher-pl');
  const { pdf } = await pdfFor({ locale: 'pl', items: { h2: 1 }, to: 'Ola' });
  if (process.env.SAVE_PDF) writeFileSync(`${process.env.SAVE_PDF}/headspa.pdf`, pdf);
});
