# Sklep z poradnikami PDF – instrukcja konfiguracji

## Jak działa?

1. Klient na stronie `/shop/materials/` (Sklep → Materiały) klika **Kup** → trafia na stronę płatności Stripe (Payment Link).
2. Zaznacza zgodę na natychmiastowe dostarczenie treści cyfrowej, płaci BLIK-iem lub kartą.
3. Stripe przekierowuje go na ukrytą stronę `/shop/materials/thanks-<token>/` z przyciskiem **Pobierz PDF** (plik leży na Google Drive).
4. Każda sprzedaż (kto, co, kiedy, e-mail) jest widoczna w panelu Stripe → **Payments**.

Koszt: 0 zł miesięcznie, tylko prowizja Stripe od transakcji. Bez serwera i bez tokenów do odnawiania.

Poradnik bez linku do płatności wyświetla się na stronie jako **Wkrótce**.

## Krok 1: Konto Stripe

1. Załóż konto: https://dashboard.stripe.com/register
2. Uzupełnij dane firmy i konto bankowe do wypłat, przejdź weryfikację.

## Krok 2: Metody płatności

1. https://dashboard.stripe.com/settings/payment_methods
2. Włącz **BLIK**, **Apple Pay** i **Google Pay** (karty są włączone domyślnie). Przelewy24 niedostępne: Stripe nie obsługuje P24 dla jednoosobowej działalności (2026-12-09).

## Krok 3: Adres regulaminu

1. Dane firmy (`site.company`) i data obowiązywania regulaminu i polityki prywatności (`site.legalFrom`) są w `src/_data/site.js`. Regulamin zaakceptowany 2026-12-09 – po każdej zmianie treści ustaw nową datę w `site.legalFrom`. Przy powrocie poradników dopisz do regulaminu paragraf o treściach cyfrowych (usunięty 2026-12-09, jest w historii git).
2. https://dashboard.stripe.com/settings/public → **Terms of service URL**: `https://hairandhair.pl/terms/`

## Krok 4: Plik PDF na Google Drive

1. Wgraj PDF na Google Drive.
2. **Udostępnij** → Dostęp ogólny: **Każda osoba mająca link** (Przeglądający) → **Kopiuj link**.

⚠️ Nie wrzucaj PDF-ów do repozytorium – repo jest publiczne.

## Krok 5: Wygeneruj token strony z podziękowaniem

W terminalu w katalogu projektu:

```bash
node -e "console.log(crypto.randomUUID())"
```

Skopiuj wynik, np. `3f2b9c1e-...`. To tajny fragment adresu strony z linkiem do pobrania – każdy poradnik (i każda wersja językowa) ma własny.

⚠️ Token i link do PDF są tajne – **nie wpisuj ich do repozytorium** (jest publiczne). Trafiają do sekretu `GUIDES_SECRETS` (krok 7).

## Krok 6: Payment Link w Stripe

1. https://dashboard.stripe.com/payment-links/create
2. Dodaj produkt: nazwa poradnika, cena w **PLN**, płatność jednorazowa.
3. **Options / Advanced**:
   - zaznacz zbieranie adresu e-mail (domyślnie włączone),
   - zaznacz **Require customers to accept your terms of service**,
   - w polu własnego tekstu przy zgodzie wpisz (własny tekst zastępuje domyślny, więc musi też wspominać regulamin):

     > Akceptuję [Regulamin](https://hairandhair.pl/terms/), wyrażam zgodę na dostarczenie treści cyfrowej przed upływem terminu do odstąpienia od umowy i przyjmuję do wiadomości, że tracę prawo odstąpienia od umowy.

   - włącz **Create invoices / Post-payment invoice** i w stopce faktury wpisz potwierdzenie zgody, np.: „Kupujący wyraził zgodę na dostarczenie treści cyfrowej przed upływem terminu do odstąpienia od umowy i przyjął do wiadomości utratę prawa odstąpienia.” – ustawa wymaga potwierdzenia zgody na trwałym nośniku (e-mail), inaczej klient zachowuje prawo odstąpienia,

4. **After payment** → **Don't show confirmation page** → przekieruj na:
   - PL: `https://hairandhair.pl/shop/materials/thanks-<token>/`
   - EN: `https://hairandhair.pl/en/shop/materials/thanks-<token>/`
5. Utwórz link i skopiuj adres (`https://buy.stripe.com/...`).

## Krok 7: Dodaj poradnik na stronę

**a) Dane publiczne** – w pliku `src/_data/guides.js` uzupełnij (lub dopisz) wpis:

```js
{
  slug: 'home-hair-care',
  cover: '/assets/images/resources/treatments.jpg',
  pl: {
    title: 'Pielęgnacja włosów w domu',
    description: 'Krótki opis na kafelku.',
    contents: ['Co jest w środku – punkt 1', 'Punkt 2'], // lista na podstronie /shop/materials/home-hair-care/
    price: 49,
    paymentLink: 'https://buy.stripe.com/...',          // z kroku 6
  },
  // en: { ... } – opcjonalnie, z osobnym Payment Linkiem i tokenem
},
```

**b) Dane tajne** – GitHub → repozytorium → **Settings → Secrets and variables → Actions** (https://github.com/bleto/hair-and-hair/settings/secrets/actions) → sekret **`GUIDES_SECRETS`** (utwórz lub edytuj). Wartość to JSON z linkami i tokenami **wszystkich** poradników:

```json
{
  "home-hair-care": {
    "pl": { "downloadUrl": "https://drive.google.com/file/d/...", "thankYouToken": "3f2b9c1e-..." }
  }
}
```

Klucze to `slug` z guides.js i język. Trzymaj kopię tego JSON-a w bezpiecznym miejscu (np. menedżer haseł) – GitHub nie pokazuje zapisanej wartości. Do lokalnego builda wpisz to samo w jednej linii do `.env` (wzór w `.env.example`).

**c) Publikacja:**

```bash
npm test        # testy logiki sklepu
npm run build   # z .env – sprawdza, czy wpis jest kompletny
git commit -am "Dodaj poradnik ..."
git push        # na main → automatyczny deploy
```

Build (lokalnie i na GitHubie) zatrzyma się z błędem, jeśli poradnik ma `paymentLink`, a w `GUIDES_SECRETS` brakuje `downloadUrl` albo `thankYouToken`, gdy token jest krótszy niż 12 znaków, ma inne znaki niż litery/cyfry/myślniki albo się powtarza, oraz gdy link lub token wpiszesz do `guides.js`. Nieudany deploy nie psuje strony – zostaje poprzednia wersja.

## Krok 8: Zakup testowy

Zanim włączysz sprzedaż, przetestuj całość w **trybie testowym** Stripe (przełącznik „Test mode” w panelu): utwórz testowy Payment Link, kup kartą `4242 4242 4242 4242` (dowolna przyszła data i CVC) i sprawdź, że przekierowanie prowadzi do strony z działającym linkiem do PDF. Potem utwórz ten sam link w trybie live.

## Krok 9: Poza kodem

- Uzupełnij i zweryfikuj regulamin (krok 3).
- Ustal z księgową kwestie kasy fiskalnej i VAT przy sprzedaży online.

## Klient zgubił plik

Stripe → **Payments** (https://dashboard.stripe.com/payments) → wyszukaj e-mail klienta → sprawdź, który poradnik kupił → odeślij mu adres strony z podziękowaniem (`https://hairandhair.pl/shop/materials/thanks-<token>/`).

## Link wyciekł?

Strona z podziękowaniem pokazuje link do pliku na Drive, więc trzeba zmienić oba:

1. Google Drive: wyłącz udostępnianie starego pliku (albo usuń go) i wgraj PDF ponownie → nowy link (krok 4).
2. Wygeneruj nowy token (krok 5).
3. Podmień `downloadUrl` i `thankYouToken` w sekrecie `GUIDES_SECRETS` i adres przekierowania w Payment Linku (krok 6).
4. Uruchom deploy (Actions → Deploy → Run workflow). Stary adres i stary link do pliku przestaną działać.

---

## Vouchery prezentowe (`/shop/vouchers/`)

### Jak działa

1. Klient składa voucher w kreatorze: usługi z cennika albo kwota (minimum = najtańsza usługa w kreatorze), „dla kogo”, „od kogo”, dedykacja i forma: sam PDF, PDF + odbiór w gabinecie albo PDF + Paczkomat InPost. Voucher papierowy jest zawsze w opakowaniu prezentowym (gratis), wysyłka do Paczkomatu kosztuje `lockerPrice`. Podgląd ma znak wodny „PODGLĄD · NIEWAŻNY” – bez numeru, więc zrzut ekranu nie jest voucherem.
2. **Zamów i zapłać** → serwer (`worker/`) sam liczy cenę z cennika, zapisuje voucher jako „nieopłacony” i przekierowuje do płatności Stripe (BLIK, karta, Apple Pay, Google Pay – według ustawień Stripe).
3. Po płatności Stripe powiadamia serwer, a ten nadaje ważność (`validMonths`, obecnie 4 miesiące) i wysyła klientowi maila z numerem `HH-XXXX-XXXX` i linkiem **Pobierz voucher (PDF)**; gabinet dostaje kopię z danymi (e-mail klienta, dostawa, paczkomat i telefon) i tym samym linkiem. Klient wraca na stronę `/shop/vouchers/thanks/`.
4. Link prowadzi na stronę `/shop/vouchers/voucher/#<numer>.<klucz>`: podgląd vouchera z numerem i przycisk **Pobierz PDF** – plik powstaje w przeglądarce (dzięki temu serwer mieści się w darmowym planie). Klucz to 128 losowych bitów, więc cudzego vouchera nie da się otworzyć; strona dostaje tylko to, co jest na voucherze (bez e-maila i telefonu kupującego), i tylko po płatności. Voucher wykorzystany albo po terminie: link pokazuje sam komunikat („został już wykorzystany” / „stracił ważność”), bez podglądu i PDF.
5. **Panel „Sprawdź voucher”** (`https://<adres-workera><ADMIN_PATH>` – tajny adres, plus hasło): wpisz numer z vouchera → widać, co obejmuje, czy jest ważny, i przycisk **Oznacz jako wykorzystany**. Jest też lista ostatnich voucherów, link do PDF do wydruku i ponowna wysyłka maila do kupującego.

**O ważności decyduje rejestr, nie plik:** PDF da się podrobić (jak każdy dokument), dlatego przy rezerwacji i wizycie zawsze sprawdzaj numer w panelu i realizuj to, co pokazuje panel.

Natalia nic nie robi przy zwykłym voucherze PDF. Przy wersji papierowej: drukuje PDF z linku w mailu (albo z panelu); przy Paczkomacie nadaje paczkę (aplikacja InPost / Manager Paczek: kod paczkomatu + telefon + e-mail kupującego z maila).

Gdzie co zmienić:

| Co | Gdzie |
|---|---|
| ceny, nazwy usług | `src/_data/services.js` + i18n (serwer bierze te same dane) |
| usługi wyłączone z voucherów (konsultacje kontrolne) | `notForVouchers` w `lib/voucher-catalog.js` |
| ważność, cena wysyłki do Paczkomatu | `validMonths`, `lockerPrice` w `lib/voucher-catalog.js` – po zmianie wdrożyć też Workera (`npm run deploy`) |
| treść maili | `worker/src/email.js` |
| wygląd vouchera | tło (zdjęcie, kłosy, logo, karta, stopka z adresem): `design/voucher/` → `src/assets/images/vouchers/` (instrukcja w `design/voucher/README.md`); pola z danymi: `LAYOUT` i `voucherContent()` w `src/assets/js/voucher.js`; PDF: `src/assets/js/voucher-pdf.js` (czcionki: `src/assets/fonts/voucher/`) |

### Koszty: 0 zł miesięcznie

- Stripe: tylko prowizja od sprzedaży (BLIK ok. 1,6% + 1 zł, karta EOG ok. 1,5% + 1 zł) – bez sprzedaży 0 zł.
- Cloudflare Workers + D1: plan darmowy (100 tys. zapytań dziennie, 10 ms CPU na zapytanie – serwer nie generuje PDF, więc się mieści).
- Resend: plan darmowy (3000 maili/mies., 100 dziennie).

### Uruchomienie lokalne (bez kont)

```bash
cd worker
npm install
cp .dev.vars.example .dev.vars   # RESEND_API_KEY pusty = maile tylko w logu
npm run db:init                  # lokalna baza
npm run dev                      # http://localhost:8787 (panel: /admin-lokalnie, hasło z .dev.vars)
```

`SITE_URL` w `.dev.vars` kieruje linki z maili (w logu) na lokalną stronę `http://localhost:8080`.

W drugim terminalu `npm run dev` w katalogu głównym – kreator w trybie dev wysyła zamówienia do `http://localhost:8787`. Z `FAKE_PAYMENTS=true` w `.dev.vars` (domyślnie w przykładzie) **Zamów i zapłać** od razu „opłaca” voucher bez Stripe: maile lądują w logu serwera, a przeglądarka przechodzi na stronę vouchera z PDF. Żeby testować prawdziwy Stripe (tryb testowy): usuń tę linię, wpisz `sk_test_...` i użyj `stripe listen --events checkout.session.completed,checkout.session.async_payment_succeeded --forward-to localhost:8787/stripe/webhook` (Stripe CLI) – jego `whsec_...` wpisz jako `STRIPE_WEBHOOK_SECRET`. `node scripts/fake-webhook.js HH-XXXX-XXXX` udaje webhook dla vouchera „nieopłaconego” z lokalnej bazy. Testy: `npm test` w katalogu głównym (strona + serwer).

### Uruchomienie produkcyjne

> Stan 2026-12-08: Worker wdrożony – `https://hair-and-hair-vouchers.hair-and-hair-vouchers.workers.dev` (panel: tajny adres z sekretu `ADMIN_PATH` – zapisany u gabinetu, nie w repo). Baza D1 `vouchers`, `STRIPE_SECRET_KEY` (test, sandbox), `STRIPE_WEBHOOK_SECRET` (webhook w sandboxie), `ADMIN_PATH`, `ADMIN_PASSWORD` wgrane. Brakuje: `RESEND_API_KEY`.

**1. Stripe** (konto z kroków 1–3 wyżej – metody płatności i adres regulaminu są wymagane):
1. https://dashboard.stripe.com/apikeys → **Secret key** (`sk_live_...`; do testów `sk_test_...` w trybie testowym).
2. Po wdrożeniu Workera (krok 2): https://dashboard.stripe.com/webhooks → **Add endpoint** → `https://<adres-workera>/stripe/webhook`, zdarzenia `checkout.session.completed` i `checkout.session.async_payment_succeeded` → skopiuj **Signing secret** (`whsec_...`).

**2. Cloudflare Worker** (konto na https://dash.cloudflare.com, plan darmowy):
```bash
cd worker
npx wrangler login
npx wrangler d1 create vouchers        # wpisz zwrócone database_id do wrangler.toml
npm run db:init:remote
npx wrangler secret put STRIPE_SECRET_KEY
npx wrangler secret put STRIPE_WEBHOOK_SECRET
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put ADMIN_PATH       # tajny adres panelu, np. /panel-<24 losowe znaki>; bez niego panel jest wyłączony
npx wrangler secret put ADMIN_PASSWORD   # hasło do panelu – długie, tylko dla gabinetu
npm run deploy                           # wypisze adres, np. https://hair-and-hair-vouchers.<konto>.workers.dev
```
Adres Workera wpisz w `api` w `src/_data/shop.js` (`vouchers`).

**3. Resend** (https://resend.com): **Domains → Add domain** `hairandhair.pl` → dodaj u dostawcy domeny 3 rekordy DNS, które pokaże Resend → po weryfikacji **API Keys → Create** (uprawnienie *Sending access*) → `RESEND_API_KEY`. Nadawca: `FROM_EMAIL` w `worker/wrangler.toml`. Do testów przed weryfikacją domeny: `Hair & Hair <onboarding@resend.dev>` (Resend wysyła wtedy tylko na adres właściciela konta).

**4. Test w trybie testowym Stripe:** klucze `sk_test_` / webhook z trybu testowego → zamów voucher na stronie, zapłać kartą testową `4242 4242 4242 4242` → sprawdź maila, PDF i panel. Potem podmień klucze na `live` (`npx wrangler secret put ...`) i dodaj webhook w trybie live.

**5. Publikacja:** `published: true` w `src/_data/shop.js` (`vouchers`). Wtedy dział pojawia się w menu „Sklep”, a przycisk vouchera w cenniku prowadzi do kreatora.

⚠️ Polityka prywatności (PDF) powinna wymieniać nowych odbiorców danych: Stripe (płatność), Resend (wysyłka maili), InPost (telefon przy wysyłce do Paczkomatu), Cloudflare (serwer).
