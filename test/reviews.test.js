import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseBooksyRating, parseGoogleEmbedRating } from '../lib/reviews.js';

// Wycinek z prawdziwej strony profilu Booksy (2026-12-07)
const page = `<script type="application/ld+json">{"@context":"https://schema.org","@type":"BeautySalon",
  "name":"Hair&Hair","aggregateRating":{"@type":"AggregateRating","ratingValue":5,"reviewCount":221}}</script>
  <div>"reviewsCount":193</div>`;

test('parseBooksyRating czyta ocenę i liczbę opinii z JSON-LD', () => {
  assert.deepEqual(parseBooksyRating(page), { rating: 5, count: 221 });
});

test('parseBooksyRating zwraca null, gdy Booksy zmieni format strony', () => {
  assert.equal(parseBooksyRating('<html>brak danych</html>'), null);
  assert.equal(parseBooksyRating('"aggregateRating":{zepsuty json}'), null);
});

test('parseBooksyRating odrzuca bezsensowne wartości', () => {
  assert.equal(parseBooksyRating('"aggregateRating":{"ratingValue":7,"reviewCount":10}'), null);
  assert.equal(parseBooksyRating('"aggregateRating":{"ratingValue":4.5,"reviewCount":-1}'), null);
  assert.equal(parseBooksyRating('"aggregateRating":{"ratingValue":4.5}'), null);
});

// Wycinek z prawdziwej ramki mapy Google (2026-12-07). Pierwsze wystąpienie cid to inna tablica – parser ma je pominąć.
const CID = '14974353597104021963';
const embed = `[null,"22384523243398251","${CID}"],"/g/11r_cljyst",null,[4.1,"Opinie: 999"],[["0x47165d9596e1a46b:0xcfcf9742507a61cb","HAIR\\u0026HAIR Gabinet, Ruczaj 17a",[50.0258507,19.9215768],"${CID}"],"HAIR\\u0026HAIR Gabinet Trychologiczny Natalia Kuklińska",["Ruczaj 17a/lokal B","30-409 Kraków"],4.800000190734863,"Opinie: 26",null`;

test('parseGoogleEmbedRating czyta ocenę i liczbę opinii gabinetu z ramki mapy', () => {
  assert.deepEqual(parseGoogleEmbedRating(embed, CID), { rating: 4.8, count: 26 });
});

test('parseGoogleEmbedRating obsługuje liczbę z separatorem tysięcy', () => {
  const big = embed.replace('"Opinie: 26"', '"Opinie: 1 234"');
  assert.deepEqual(parseGoogleEmbedRating(big, CID), { rating: 4.8, count: 1234 });
});

test('parseGoogleEmbedRating zwraca null dla innego miejsca lub zmienionego formatu', () => {
  assert.equal(parseGoogleEmbedRating(embed, '123'), null);
  assert.equal(parseGoogleEmbedRating('<html>nowy format</html>', CID), null);
});
