import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanPosts } from '../src/index.js';

const img = (url) => ({ medium: { mediaUrl: url, width: 700, height: 700 } });
const ok = { id: '17890000000000001', permalink: 'https://www.instagram.com/p/abc/', mediaType: 'IMAGE', sizes: img('https://behold.pictures/a/b/medium.webp'), caption: 'Opis #włosy', prunedCaption: 'Opis' };

test('przepuszcza post z Behold (też z cdn.behold.pictures), opis bez hashtagów', () => {
  const second = { ...ok, id: '2', sizes: img('https://cdn.behold.pictures/x/medium.webp') };
  const out = cleanPosts([ok, second]);
  assert.deepEqual(out.map((p) => p.src), ['https://behold.pictures/a/b/medium.webp', 'https://cdn.behold.pictures/x/medium.webp']);
  assert.equal(out[0].caption, 'Opis');
});

test('odrzuca obce adresy zdjęć i linków oraz dziwne id', () => {
  const bad = [
    { ...ok, sizes: img('https://evil.example/x.webp') },
    { ...ok, sizes: img('https://behold.pictures.evil.example/x.webp') },
    { ...ok, sizes: img('http://behold.pictures/x.webp') },
    { ...ok, sizes: undefined },
    { ...ok, permalink: 'javascript:alert(1)' },
    { ...ok, id: '../admin' },
  ];
  assert.deepEqual(cleanPosts(bad), []);
});

test('najwyżej 6 postów, opis przycięty, brak danych = pusta lista', () => {
  const many = Array.from({ length: 9 }, (_, i) => ({ ...ok, id: String(i), altText: 'x'.repeat(500) }));
  const out = cleanPosts(many);
  assert.equal(out.length, 6);
  assert.equal(out[0].caption.length, 200);
  assert.deepEqual(cleanPosts(undefined), []);
});
