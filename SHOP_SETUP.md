# Sklep z poradnikami PDF – instrukcja konfiguracji

## Jak działa?

1. Klient na stronie `/guides/` klika **Kup** → trafia na stronę płatności Stripe (Payment Link).
2. Zaznacza zgodę na natychmiastowe dostarczenie treści cyfrowej, płaci BLIK-iem lub kartą.
3. Stripe przekierowuje go na ukrytą stronę `/guides/thanks-<token>/` z przyciskiem **Pobierz PDF** (plik leży na Google Drive).
4. Każda sprzedaż (kto, co, kiedy, e-mail) jest widoczna w panelu Stripe → **Payments**.

Koszt: 0 zł miesięcznie, tylko prowizja Stripe od transakcji. Bez serwera i bez tokenów do odnawiania.

Poradnik bez linku do płatności wyświetla się na stronie jako **Wkrótce**.

## Krok 1: Konto Stripe

1. Załóż konto: https://dashboard.stripe.com/register
2. Uzupełnij dane firmy i konto bankowe do wypłat, przejdź weryfikację.

## Krok 2: Metody płatności

1. https://dashboard.stripe.com/settings/payment_methods
2. Włącz **BLIK** i **Przelewy24** (karty są włączone domyślnie).

## Krok 3: Adres regulaminu

1. Uzupełnij dane firmy w `src/terms.njk` (`[NAZWA FIRMY]`, `[NIP]`, `[ADRES]`), daj regulamin do sprawdzenia prawnikowi i usuń baner „SZKIC”.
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
   - PL: `https://hairandhair.pl/guides/thanks-<token>/`
   - EN: `https://hairandhair.pl/en/guides/thanks-<token>/`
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
    contents: ['Co jest w środku – punkt 1', 'Punkt 2'], // lista na podstronie /guides/home-hair-care/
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

- Dopisz Stripe (jako podmiot przetwarzający dane płatnicze) do polityki prywatności: `src/assets/files/privacy_pl.pdf` i `privacy_en.pdf`.
- Uzupełnij i zweryfikuj regulamin (krok 3).
- Ustal z księgową kwestie kasy fiskalnej i VAT przy sprzedaży online.

## Klient zgubił plik

Stripe → **Payments** (https://dashboard.stripe.com/payments) → wyszukaj e-mail klienta → sprawdź, który poradnik kupił → odeślij mu adres strony z podziękowaniem (`https://hairandhair.pl/guides/thanks-<token>/`).

## Link wyciekł?

Strona z podziękowaniem pokazuje link do pliku na Drive, więc trzeba zmienić oba:

1. Google Drive: wyłącz udostępnianie starego pliku (albo usuń go) i wgraj PDF ponownie → nowy link (krok 4).
2. Wygeneruj nowy token (krok 5).
3. Podmień `downloadUrl` i `thankYouToken` w sekrecie `GUIDES_SECRETS` i adres przekierowania w Payment Linku (krok 6).
4. Uruchom deploy (Actions → Deploy → Run workflow). Stary adres i stary link do pliku przestaną działać.
