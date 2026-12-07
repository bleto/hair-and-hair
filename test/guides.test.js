import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as guidesModule from '../src/_data/guides.js';
import { validateGuides, thankYouPages, guidePages, mergeSecrets } from '../lib/guides.js';

const guides = guidesModule.default;

const full = {
  title: 'T',
  description: 'D',
  price: 49,
  paymentLink: 'https://buy.stripe.com/x',
  downloadUrl: 'https://drive.google.com/x',
  thankYouToken: 'abcdef123456',
};
const placeholder = { title: 'T', description: 'D', price: 49 };
const guide = (locales) => ({ slug: 'slug-x', cover: '/c.jpg', ...locales });

test('validateGuides przepuszcza placeholder bez paymentLink', () => {
  validateGuides([guide({ pl: placeholder, en: placeholder })]);
});

test('validateGuides rzuca gdy paymentLink bez downloadUrl', () => {
  const { downloadUrl, ...pl } = full;
  assert.throws(() => validateGuides([guide({ pl })]), /slug-x.*pl/);
});

test('validateGuides rzuca gdy paymentLink bez thankYouToken', () => {
  const { thankYouToken, ...pl } = full;
  assert.throws(() => validateGuides([guide({ pl })]), /slug-x.*pl/);
});

test('validateGuides rzuca gdy thankYouToken krótszy niż 12 znaków', () => {
  assert.throws(() => validateGuides([guide({ pl: { ...full, thankYouToken: 'short' } })]), /slug-x.*pl/);
});

test('validateGuides rzuca przy zduplikowanym thankYouToken, bez ujawniania tokenu w komunikacie', () => {
  assert.throws(
    () => validateGuides([guide({ pl: full }), { ...guide({ en: full }), slug: 'slug-y' }]),
    (error) => /slug-y.*en.*zduplikowany/.test(error.message) && !error.message.includes(full.thankYouToken)
  );
});

test('thankYouPages zwraca tylko wersje z tokenem i plikiem', () => {
  const pages = thankYouPages([guide({ pl: full, en: placeholder })]);
  assert.equal(pages.length, 1);
  assert.equal(pages[0].locale, 'pl');
  assert.equal(pages[0].downloadUrl, full.downloadUrl);
  assert.equal(pages[0].thankYouToken, full.thankYouToken);
});

test('domyślny export ma items i thankYouPages', () => {
  assert.ok(guides.items.length >= 1);
  assert.ok(Array.isArray(guides.thankYouPages));
});

test('plik danych eksportuje tylko default (inaczej Eleventy podaje szablonom cały moduł)', () => {
  assert.deepEqual(Object.keys(guidesModule), ['default']);
});

test('validateGuides rzuca gdy thankYouToken ma znaki psujące adres', () => {
  assert.throws(() => validateGuides([guide({ pl: { ...full, thankYouToken: 'abc/def?123456' } })]), /slug-x.*pl/);
});

test('guidePages zwraca podstronę dla każdej wersji językowej, bez sekretów', () => {
  const pages = guidePages([guide({ pl: full })]);
  assert.equal(pages.length, 1);
  assert.equal(pages[0].locale, 'pl');
  assert.equal(pages[0].slug, 'slug-x');
  assert.equal(pages[0].title, 'T');
  assert.equal(pages[0].paymentLink, full.paymentLink);
  assert.equal(pages[0].downloadUrl, undefined);
  assert.equal(pages[0].thankYouToken, undefined);
});

test('mergeSecrets dokleja downloadUrl i thankYouToken z JSON-a', () => {
  const { downloadUrl, thankYouToken, ...pub } = full;
  const json = JSON.stringify({ 'slug-x': { pl: { downloadUrl, thankYouToken } } });
  const [merged] = mergeSecrets([guide({ pl: pub, en: placeholder })], json);
  assert.equal(merged.pl.downloadUrl, downloadUrl);
  assert.equal(merged.pl.thankYouToken, thankYouToken);
  assert.equal(merged.en.downloadUrl, undefined);
});

test('mergeSecrets bez JSON-a zwraca dane bez zmian', () => {
  const items = [guide({ pl: placeholder })];
  assert.deepEqual(mergeSecrets(items, undefined), items);
});

test('mergeSecrets rzuca gdy sekret wpisano do publicznego guides.js', () => {
  assert.throws(() => mergeSecrets([guide({ pl: full })], undefined), /slug-x.*pl/);
});

test('mergeSecrets rzuca czytelnie przy niepoprawnym JSON-ie', () => {
  assert.throws(
    () => mergeSecrets([guide({ pl: placeholder })], '{"x": tajne}'),
    (error) => /GUIDES_SECRETS/.test(error.message) && !error.message.includes('tajne')
  );
});
