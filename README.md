# 💇‍♀️ Hair & Hair - Gabinet Trychologiczny

Strona internetowa gabinetu trychologicznego Hair & Hair w Krakowie.

## ✨ Funkcje

- 🌍 **Dwujęzyczna** - Polski / English
- 📱 **Responsywna** - działa na wszystkich urządzeniach
- 📸 **Instagram Feed** - najnowsze posty (Behold.so → worker `ig.hairandhair.pl`)
- ⚡ **Szybka** - statyczny HTML generowany przez 11ty
- 🚀 **Auto-deploy** - każdy push → nowa wersja live

## 🛠️ Technologie

- [11ty (Eleventy)](https://www.11ty.dev/) - Static Site Generator
- [Nunjucks](https://mozilla.github.io/nunjucks/) - Templating
- [Bootstrap 5](https://getbootstrap.com/) - CSS Framework
- [Font Awesome](https://fontawesome.com/) - Ikony
- [Behold.so](https://behold.so) + Cloudflare Worker - Feed Instagram
- [GitHub Actions](https://github.com/features/actions) - CI/CD
- [GitHub Pages](https://pages.github.com/) - Hosting

## 📦 Instalacja

```bash
# Klonuj repo
git clone https://github.com/bleto/hair-and-hair.git
cd hair-and-hair

# Zainstaluj zależności
npm install

# Skopiuj .env.example do .env (opcjonalnie – sklep z poradnikami)
cp .env.example .env

# Uruchom dev server
npm run dev
```

Strona dostępna na: http://localhost:8080

## 🚀 Deployment

### Automatyczny deploy (GitHub Pages)

Każdy push na branch `main` automatycznie deployuje stronę.

```bash
git add .
git commit -m "Twoje zmiany"
git push origin main
```

Strona dostępna na: https://bleto.github.io/hair-and-hair/

## 📝 Komendy

```bash
npm run dev      # Start dev server (localhost:8080)
npm run build    # Build strony do folderu dist/
npm run clean    # Wyczyść cache i dist/
npm run format   # Prettier formatowanie
```

## 📸 Instagram Feed

Posty serwuje osobny Cloudflare Worker (`instagram-worker/`, adres `ig.hairandhair.pl`): co godzinę pobiera
6 najnowszych postów z feedu JSON Behold.so (Behold trzyma dostęp do Instagrama – bez tokenów Meta).
Strona pokazuje posty z ostatniego buildu, a skrypt w przeglądarce podmienia je na najnowsze.

Zobacz: [INSTAGRAM_SETUP.md](INSTAGRAM_SETUP.md)

## 🌍 Tłumaczenia

Pliki z tłumaczeniami:

- `src/_data/i18n/pl.js` - Polski
- `src/_data/i18n/en.js` - English

Dodawanie nowego tekstu:

```javascript
// pl.js
nav: {
  home: 'Strona Główna',
  newPage: 'Nowa Strona'  // ← dodaj tutaj
}

// en.js
nav: {
  home: 'Home',
  newPage: 'New Page'  // ← i tutaj
}
```

Użycie w template:

```nunjucks
<a href="...">{{ 'nav.newPage' | t(locate) }}</a>
```

## 📁 Struktura projektu

```
hair-and-hair/
├── .github/workflows/      # GitHub Actions workflows
│   └── deploy-github-pages.yml
├── instagram-worker/       # Feed Instagrama (Cloudflare Worker, ig.hairandhair.pl)
├── worker/                 # Vouchery (Cloudflare Worker, api.hairandhair.pl)
├── src/
│   ├── _data/
│   │   ├── i18n/          # Tłumaczenia (pl.js, en.js)
│   │   ├── translations.js # Konfiguracja i18n
│   │   └── instagram.js   # Posty z workera ig.hairandhair.pl
│   ├── _includes/
│   │   ├── layout.njk     # Layout bazowy
│   │   ├── header.njk     # Nagłówek z menu
│   │   └── footer.njk     # Stopka
│   ├── assets/
│   │   ├── css/           # Style CSS
│   │   ├── js/            # JavaScript
│   │   ├── images/        # Obrazy
│   │   └── vendors/       # Biblioteki zewnętrzne
│   ├── index.njk          # Strona główna
│   ├── contact.njk        # Kontakt
│   ├── pricing.njk        # Cennik
│   ├── 404.njk            # Strona błędu
│   └── sitemap.njk        # Sitemap XML
├── static/                # Pliki kopiowane 1:1 (CNAME, robots.txt)
├── dist/                  # Output buildu (gitignored)
├── .eleventy.js           # Konfiguracja 11ty
├── package.json
├── .env.example           # Przykładowa konfiguracja
├── .gitignore
└── README.md
```

## 🔐 Zmienne środowiskowe

GitHub (Settings → Secrets and variables → Actions): `GUIDES_SECRETS` – sklep z poradnikami (SHOP_SETUP.md).
Adres feedu Instagrama jest sekretem workera (`INSTAGRAM_SETUP.md`), nie GitHuba.

## 📚 Dokumentacja

- [INSTAGRAM_SETUP.md](INSTAGRAM_SETUP.md) - Konfiguracja Instagram API

## 🐛 Troubleshooting

### Build nie działa?

```bash
npm run clean
npm install
npm run build
```

### Instagram posty się nie pokazują?

1. Otwórz https://ig.hairandhair.pl/posts – powinna być lista postów
2. Pusta lista lub stare posty → logi workera: `cd instagram-worker && npx wrangler tail` (INSTAGRAM_SETUP.md)

### GitHub Pages nie deployuje?

1. **Settings** → **Pages** → **Source** = GitHub Actions
2. Sprawdź logi w **Actions** tab
3. Sprawdź czy `main` branch jest poprawny w workflow

## 📄 Licencja

ISC

## 👤 Autor

**Piotr Bletek (bleto)**

- Email: p.bletek@gmail.com
- GitHub: [@bleto](https://github.com/bleto)

## 🔗 Linki

- 🌐 Live Site: https://bleto.github.io/hair-and-hair/
- 📱 Instagram: [@hair.and.hair.trychologia](https://www.instagram.com/hair.and.hair.trychologia/)
- 📍 Lokalizacja: Kraków, Polska
