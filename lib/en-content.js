// Reguły publikacji angielskich stron problemów i artykułów (src/_data/problemsEn.js, articlesEn.js).
// Wywoływane w buildzie – błąd zatrzymuje wdrożenie, więc na produkcji zostaje poprzednia wersja strony.
// Sprawdzane są tylko opublikowane wpisy EN: szkice mogą linkować do czegokolwiek.

const LINK = /href="(\/en\/(problems|articles)\/([^"/]+)\/)"/g;

export function validateEnContent({ plProblems, plArticles, enProblems, enArticles }) {
  const published = { problems: enProblems, articles: enArticles };
  for (const [kind, en, pl] of [['problems', enProblems, plProblems], ['articles', enArticles, plArticles]]) {
    for (const e of en.filter((x) => x.published)) {
      const where = `EN ${kind}/${e.slug}`;
      if (!pl.find((p) => p.slug === e.pl)?.published) throw new Error(`${where}: polska wersja "${e.pl}" nie jest opublikowana`);
      const html = [e.lead, ...(e.sections ?? []).map((s) => s.html), ...(e.faq ?? []).map((f) => f.a)].join('\n');
      for (const [, url, targetKind, slug] of html.matchAll(LINK)) {
        if (!published[targetKind].some((t) => t.slug === slug && t.published))
          throw new Error(`${where}: link do ${url} – ta strona EN nie jest opublikowana (opublikuj ją razem albo usuń link)`);
      }
    }
  }
}
