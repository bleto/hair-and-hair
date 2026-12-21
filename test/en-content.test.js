import { test } from 'node:test';
import assert from 'node:assert/strict';
import problems from '../src/_data/problems.js';
import articles from '../src/_data/articles.js';
import problemsEn from '../src/_data/problemsEn.js';
import articlesEn from '../src/_data/articlesEn.js';

// Slugi EN ustalone w .claude/superpowers/specs/2026-12-17-en-problems-articles-design.md
const SLUGS = {
  problems: ['hair-loss-in-women', 'postpartum-hair-loss', 'seborrheic-dermatitis', 'dandruff', 'androgenetic-alopecia', 'itchy-scalp', 'scalp-pain', 'hair-loss-thyroid-pcos', 'stress-hair-loss', 'oily-scalp'],
  articles: ['how-many-hairs-a-day-is-normal', 'scalp-massage-and-hair', 'ozempic-and-hair-loss', 'biotin-for-hair', 'rosemary-oil-vs-minoxidil', 'collagen-for-hair-growth'],
};
const sets = [
  { kind: 'problems', pl: problems.all, en: problemsEn.all, data: problemsEn },
  { kind: 'articles', pl: articles.all, en: articlesEn.all, data: articlesEn },
];

const texts = (e) => [e.lead, ...(e.sections ?? []).map((s) => s.html), ...(e.faq ?? []).map((f) => f.a)].join('\n');

for (const { kind, pl, en, data } of sets) {
  test(`${kind}: każdy wpis EN wskazuje istniejący polski slug`, () => {
    const plSlugs = pl.map((p) => p.slug);
    for (const e of en) assert.ok(plSlugs.includes(e.pl), `${e.slug} → pl: ${e.pl}`);
  });

  test(`${kind}: slugi EN unikalne i ze spec`, () => {
    const slugs = en.map((e) => e.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const s of slugs) assert.ok(SLUGS[kind].includes(s), s);
    assert.equal(new Set(en.map((e) => e.pl)).size, en.length, 'dwa wpisy EN dla jednego PL');
  });

  test(`${kind}: linki w treści EN prowadzą tylko do /en/`, () => {
    for (const e of en) {
      const bad = texts(e).match(/href="\/(?!en\/)[^"]*"/g);
      assert.equal(bad, null, `${e.slug}: ${bad}`);
    }
  });

  test(`${kind}: opublikowany EN ma opublikowany PL`, () => {
    for (const e of en.filter((x) => x.published)) {
      assert.ok(pl.find((p) => p.slug === e.pl)?.published, e.slug);
    }
  });

  test(`${kind}: byPl tylko z widocznych (opublikowanych) wpisów`, () => {
    const expected = Object.fromEntries(en.filter((e) => e.published).map((e) => [e.pl, e.slug]));
    assert.deepEqual(data.byPl, expected);
    assert.deepEqual(data.items.map((e) => e.slug).sort(), en.filter((e) => e.published).map((e) => e.slug).sort());
  });
}

// Nazwany eksport w pliku danych Eleventy nadpisuje default – szkice trafiłyby na produkcję.
test('pliki danych problemów i artykułów mają tylko domyślny eksport', async () => {
  for (const f of ['problems', 'articles', 'problemsEn', 'articlesEn']) {
    const m = await import(`../src/_data/${f}.js`);
    assert.deepEqual(Object.keys(m), ['default'], f);
  }
});

for (const { kind, pl, en } of sets) {
  test(`${kind}: każdy polski wpis ma wersję EN`, () => {
    const missing = pl.filter((p) => !en.some((e) => e.pl === p.slug)).map((p) => p.slug);
    assert.deepEqual(missing, []);
  });
}

test('articles: daty EN = daty PL', () => {
  for (const e of articlesEn.all) assert.equal(e.date, articles.all.find((a) => a.slug === e.pl)?.date, e.slug);
});

// Reguły publikacji EN sprawdzane w buildzie (lib/en-content.js, wywołanie w articlesEn.js)
import { validateEnContent } from '../lib/en-content.js';

const pub = (slug, extra = {}) => ({ slug, published: true, ...extra });
const base = () => ({
  plProblems: [pub('lupiez'), pub('ldz')],
  plArticles: [pub('biotyna')],
  enProblems: [pub('dandruff', { pl: 'lupiez', sections: [{ html: '<a href="/en/problems/seb/">x</a>' }] }), pub('seb', { pl: 'ldz' })],
  enArticles: [pub('biotin', { pl: 'biotyna', sections: [{ html: '<a href="/en/problems/dandruff/">x</a> <a href="/en/consultations/">c</a>' }] })],
});

test('validateEnContent przepuszcza spójne opublikowane strony', () => {
  assert.doesNotThrow(() => validateEnContent(base()));
});

test('validateEnContent: opublikowany EN linkuje do szkicu EN → błąd', () => {
  const d = base();
  d.enProblems[1].published = false;
  assert.throws(() => validateEnContent(d), /dandruff.*\/en\/problems\/seb\//);
});

test('validateEnContent: link do nieistniejącej strony EN → błąd', () => {
  const d = base();
  d.enArticles[0].sections[0].html = '<a href="/en/articles/nope/">x</a>';
  assert.throws(() => validateEnContent(d), /biotin.*\/en\/articles\/nope\//);
});

test('validateEnContent: opublikowany EN z polskim szkicem → błąd', () => {
  const d = base();
  d.plProblems[0].published = false;
  assert.throws(() => validateEnContent(d), /dandruff.*lupiez/);
});

test('validateEnContent: szkice EN nie są sprawdzane', () => {
  const d = base();
  d.enProblems[0].published = false;
  d.plProblems[0].published = false;
  d.enArticles[0].published = false;
  assert.doesNotThrow(() => validateEnContent(d));
});
