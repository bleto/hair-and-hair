// Pasek ocen na stronie głównej (src/_includes/reviews-bar.njk).
// Ocena i liczba opinii pobierane przy każdym buildzie (deploy co poniedziałek) – parsery w lib/reviews.js:
//   Booksy – z publicznej strony profilu (dane strukturalne JSON-LD),
//   Google – z ramki mapy, którą strona i tak osadza (nieoficjalny format, może się zmienić).
// rating/count poniżej to zapas, gdy pobranie się nie uda – build wtedy nie pada, tylko ostrzega w logu.
// Zapas aktualny na 2026-12-07; warto go odświeżyć, gdy w logu pojawi się ostrzeżenie.
import { parseBooksyRating, parseGoogleEmbedRating } from '../../lib/reviews.js';
import site from './site.js';

const GOOGLE_CID = '14974353597104021963';

async function fetchRating(name, url, parse) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const parsed = parse(await res.text());
    if (!parsed) throw new Error('nie znaleziono oceny na stronie (zmienił się format?)');
    return parsed;
  } catch (error) {
    console.warn(`⚠️  ${name}: nie pobrano opinii (${error.message}), używam wartości z reviews.js`);
    return null;
  }
}

export default async function () {
  const booksyUrl =
    'https://booksy.com/pl-pl/96326_hair-hair-gabinet-trychologiczny_salon-kosmetyczny_8820_krakow';

  const [booksy, google] = await Promise.all([
    fetchRating('Booksy', booksyUrl, parseBooksyRating),
    fetchRating('Google', site.googleMapUrl, (html) => parseGoogleEmbedRating(html, GOOGLE_CID)),
  ]);

  return [
    { name: 'Booksy', rating: 5.0, count: 221, ...booksy, url: booksyUrl },
    { name: 'Google', rating: 4.8, count: 26, ...google, url: `https://maps.google.com/?cid=${GOOGLE_CID}` },
  ];
}
