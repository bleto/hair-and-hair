// Logika poradników trzymana poza src/_data – Eleventy z pliku danych z nazwanymi eksportami
// podaje szablonom cały moduł zamiast `default`.

const MIN_TOKEN_LENGTH = 12;
const TOKEN_CHARS = /^[A-Za-z0-9-]+$/;
const LOCALES = ['pl', 'en'];
const SECRET_KEYS = ['downloadUrl', 'thankYouToken'];

export function validateGuides(items) {
  const tokens = new Set();
  for (const item of items) {
    for (const locale of LOCALES) {
      const data = item[locale];
      if (!data) continue;
      const where = `poradnik "${item.slug}" (${locale})`;
      if (data.paymentLink && !data.downloadUrl) throw new Error(`${where}: jest paymentLink, brak downloadUrl`);
      if (data.paymentLink && !data.thankYouToken) throw new Error(`${where}: jest paymentLink, brak thankYouToken`);
      if (!data.thankYouToken) continue;
      if (data.thankYouToken.length < MIN_TOKEN_LENGTH)
        throw new Error(`${where}: thankYouToken krótszy niż ${MIN_TOKEN_LENGTH} znaków`);
      if (!TOKEN_CHARS.test(data.thankYouToken))
        throw new Error(`${where}: thankYouToken może zawierać tylko litery, cyfry i myślniki`);
      if (tokens.has(data.thankYouToken)) throw new Error(`${where}: zduplikowany thankYouToken (ten sam co w innym poradniku)`);
      tokens.add(data.thankYouToken);
    }
  }
}

export function thankYouPages(items) {
  return items.flatMap((item) =>
    LOCALES
      .filter((locale) => item[locale]?.thankYouToken && item[locale]?.downloadUrl)
      .map((locale) => {
        const { title, downloadUrl, thankYouToken } = item[locale];
        return { locale, slug: item.slug, cover: item.cover, title, downloadUrl, thankYouToken };
      })
  );
}

// Podstrony /guides/<slug>/ – tylko dane publiczne.
export function guidePages(items) {
  return items.flatMap((item) =>
    LOCALES.filter((locale) => item[locale]).map((locale) => {
      const { downloadUrl, thankYouToken, ...data } = item[locale];
      return { locale, slug: item.slug, cover: item.cover, ...data };
    })
  );
}

// Repo jest publiczne: downloadUrl i thankYouToken przychodzą z sekretu GUIDES_SECRETS (JSON),
// np. {"home-hair-care":{"pl":{"downloadUrl":"https://drive...","thankYouToken":"3f2b..."}}}
export function mergeSecrets(items, secretsJson) {
  for (const item of items)
    for (const locale of LOCALES)
      for (const key of SECRET_KEYS)
        if (item[locale]?.[key])
          throw new Error(`poradnik "${item.slug}" (${locale}): ${key} nie może być w guides.js (repo jest publiczne) – przenieś do GUIDES_SECRETS`);
  if (!secretsJson) return items;
  let secrets;
  try {
    secrets = JSON.parse(secretsJson);
  } catch {
    // bez error.message – nowsze Node cytują w nim fragment wejścia, a to sekret
    throw new Error('GUIDES_SECRETS: niepoprawny JSON – sprawdź cudzysłowy i przecinki');
  }
  return items.map((item) => {
    const merged = { ...item };
    for (const locale of LOCALES)
      if (item[locale] && secrets[item.slug]?.[locale]) {
        const secret = secrets[item.slug][locale];
        merged[locale] = { ...item[locale], ...Object.fromEntries(SECRET_KEYS.filter((k) => k in secret).map((k) => [k, secret[k]])) };
      }
    return merged;
  });
}
