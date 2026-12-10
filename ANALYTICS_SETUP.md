# Google Analytics 4 – instrukcja włączenia

Włączone 2026-12-10: identyfikator `G-X7FFFQPDCN` w `src/_data/site.js` (pusty = skrypt Google w ogóle nie trafia na stronę).

**Stan konfiguracji w GA (2026-12-10):** przechowywanie 14 mies., Google Signals wyłączone, 4 kluczowe zdarzenia (raz na sesję), `stripe.com` w niechcianych odesłaniach, połączone z Search Console (usługa `https://hairandhair.pl/`, sitemap przesłany). Własny ruch: bez filtra IP (zmienne IP) – na własnych urządzeniach „Odrzuć” w banerze. Linki z UTM w bio IG, wizytówce Google i Booksy. Kontener `GTM-WNCZKCWL` istnieje, ale nie jest na stronie – nie dodawać obok gtag (podwójne liczenie).

## Co już działa w kodzie

- **Zgoda na cookies (Consent Mode v2)** – `src/_includes/layout.njk`. Bez kliknięcia „Akceptuj” w banerze GA nie zapisuje cookies (wysyła tylko anonimowe sygnały bez cookies). Reklamowe zgody są zawsze wyłączone.
- **Odsłony** – wysyła je sam tag Google (1 na wejście). Nie dodawać własnego `gtag('event', 'page_view')` – liczyłoby podwójnie.
- **Kliknięcia** – `src/assets/js/analytics-events.js`:

| Zdarzenie | Kiedy |
|---|---|
| `booksy_click` | link do Booksy |
| `booking_click` | link do strony rezerwacji |
| `contact_phone_click` | link `tel:` |
| `contact_email_click` | link `mailto:` |
| `voucher_order_click` | przycisk „Zamów i zapłać” w kreatorze vouchera |
| `training_signup_click` | link do zapisów na szkolenie (manualni.com) |

- **Bez tajnych adresów** – część adresu po `#` (numer i klucz vouchera) GA sam pomija; na stronach z tokenem w adresie (`/thanks-<token>/`, podziękowanie za poradnik) GA się nie ładuje. Uwaga: GA ignoruje `page_location` z `gtag('config')` – adresu nie da się „wyczyścić” w konfiguracji.
- **Nie używać parametru `language`** w zdarzeniach – GA traktuje go jako język przeglądarki i nadpisuje dane.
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
- Wersję językową strony widać w **Strony i ekrany** – adresy EN zaczynają się od `/en/`. (Wbudowany wymiar „Język” to język przeglądarki.)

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

## Jak czytać statystyki

**Czy zbiera poprawnie** (raz, po wdrożeniu):
1. Incognito → strona → **Akceptuj** → GA **Raporty → Czas rzeczywisty**: 1 użytkownik, w „Liczba zdarzeń według nazwy zdarzenia” `page_view` rośnie o 1 na każdą otwartą stronę (nie o 2).
2. Kliknij telefon / Booksy → pojawia się `contact_phone_click` / `booksy_click`.
3. Liczby w GA będą **niższe niż realny ruch** – osoby, które nie kliknęły „Akceptuj”, liczą się tylko szacunkowo (modelowanie Google przy Consent Mode, przy małym ruchu zwykle wcale). To normalne; porównuj trendy, nie liczby bezwzględne.

**Na co dzień** (Raporty, zakres dat w prawym górnym rogu, porównanie z poprzednim okresem):
- **Pozyskanie → Pozyskanie ruchu** – skąd przychodzą ludzie: `google / organic` (wyszukiwarka), `instagram.com / referral`, `(direct)`, `booksy` itd.
- **Zaangażowanie → Strony i ekrany** – które strony są czytane (problemy, cennik, Head Spa, sklep).
- **Zaangażowanie → Zdarzenia** – ile było kliknięć w Booksy, telefon, voucher, szkolenie; kliknij nazwę zdarzenia → z jakich stron.
- **Zaangażowanie → Strony docelowe** – na które strony ludzie wchodzą jako pierwsze (np. artykuły z Google).

**Ruch z bio Instagrama**: link w bio może prowadzić na `https://hairandhair.pl/linki/?utm_source=instagram&utm_medium=bio` – wtedy w „Pozyskanie ruchu” widać osobno `instagram / bio`.

## Nowe zdarzenie

Kolejny warunek w `src/assets/js/analytics-events.js` (np. `if (href.includes('instagram.com')) { sendEvent('instagram_click', { href }); return; }`). Nazwy małymi literami z `_`, do 40 znaków.

## Uwaga: nie śledzimy zakupów

Płatność za voucher odbywa się na stronie Stripe, a voucher jest tworzony na serwerze – GA widzi tylko kliknięcie „Zamów i zapłać”, nie samą sprzedaż. Liczbę sprzedanych voucherów sprawdzaj w Stripe lub w panelu voucherów.
