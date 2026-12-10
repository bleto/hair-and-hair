# Google Analytics 4 – instrukcja włączenia

Kod jest gotowy – brakuje tylko identyfikatora pomiaru. Dopóki `ga4MeasurementId` jest pusty, skrypt Google w ogóle nie trafia na stronę.

## Co już działa w kodzie

- **Zgoda na cookies (Consent Mode v2)** – `src/_includes/layout.njk`. Bez kliknięcia „Akceptuj” w banerze GA nie zapisuje cookies (wysyła tylko anonimowe sygnały bez cookies). Reklamowe zgody są zawsze wyłączone.
- **Odsłony** z parametrem `language` (pl/en).
- **Kliknięcia** – `src/assets/js/analytics-events.js`:

| Zdarzenie | Kiedy |
|---|---|
| `booksy_click` | link do Booksy |
| `booking_click` | link do strony rezerwacji |
| `contact_phone_click` | link `tel:` |
| `contact_email_click` | link `mailto:` |
| `voucher_order_click` | przycisk „Zamów i zapłać” w kreatorze vouchera |
| `training_signup_click` | link do zapisów na szkolenie (manualni.com) |

- **Bez tajnych adresów** – do Google nie trafia część adresu po `#` (numer i klucz vouchera) ani token strony z podziękowaniem za poradnik (`/thanks-<token>/` → `/thanks/`).
- **Polityka prywatności** (§ 5) już opisuje cookies `_ga`, `_ga_*`.

## Krok 1: Utwórz usługę GA4

1. https://analytics.google.com → **Administracja** (koło zębate) → **Utwórz** → **Usługa**.
2. Nazwa: `hairandhair.pl`, strefa czasowa **Polska**, waluta **PLN**.
3. **Strumień danych** → **Internet** → adres `https://hairandhair.pl`, nazwa `Strona`.
4. Skopiuj **Identyfikator pomiaru** (`G-XXXXXXXXXX`).

## Krok 2: Ustawienia usługi (jednorazowo)

- **Administracja → Przechowywanie danych** → **14 miesięcy** (domyślne 2 miesiące to za mało na porównania rok do roku).
- **Strumień danych → Pomiar zaawansowany** – zostaw włączony (przewijanie, kliknięcia w linki wychodzące, pobrania plików).
- **Administracja → Ustawienia gromadzenia danych** – **Google Signals wyłączone** (polityka prywatności o nich nie mówi).
- **Administracja → Definicje niestandardowe → Utwórz wymiar niestandardowy**: nazwa `Język`, zakres **Zdarzenie**, parametr `language`. Bez tego język nie pojawi się w raportach.

## Krok 3: Wpisz identyfikator w kodzie

`src/_data/site.js`:
```js
ga4MeasurementId: 'G-XXXXXXXXXX',
```
Commit + push na `main` → GitHub Actions wdraża stronę.

## Krok 4: Sprawdź, czy działa

1. Otwórz stronę w trybie incognito → w banerze kliknij **Akceptuj**.
2. GA → **Raporty → Czas rzeczywisty** – w ciągu ~1 minuty widać 1 użytkownika.
3. Kliknij numer telefonu lub przycisk Booksy → w czasie rzeczywistym pojawia się `contact_phone_click` / `booksy_click`.
4. Dokładniej: **Administracja → DebugView** + rozszerzenie Chrome „Google Analytics Debugger”.

Dane w zwykłych raportach pojawiają się po 24–48 h.

## Krok 5: Kluczowe zdarzenia (konwersje)

Gdy zdarzenia pojawią się w **Administracja → Zdarzenia** (po pierwszym kliknięciu, do 24 h), oznacz jako **kluczowe**:
`booksy_click`, `contact_phone_click`, `voucher_order_click`, `training_signup_click`.

Wtedy w raportach widać, które strony i źródła ruchu (Instagram, Google, Booksy) przynoszą rezerwacje.

## Nowe zdarzenie

Kolejny warunek w `src/assets/js/analytics-events.js` (np. `if (href.includes('instagram.com')) { sendEvent('instagram_click', { href }); return; }`). Nazwy małymi literami z `_`, do 40 znaków.

## Uwaga: nie śledzimy zakupów

Płatność za voucher odbywa się na stronie Stripe, a voucher jest tworzony na serwerze – GA widzi tylko kliknięcie „Zamów i zapłać”, nie samą sprzedaż. Liczbę sprzedanych voucherów sprawdzaj w Stripe lub w panelu voucherów.
