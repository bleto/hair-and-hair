# Instagram na stronie – jak to działa

Sekcja „Instagram” na stronie głównej pokazuje 6 najnowszych postów z konta @hairandhair_trycholog.
Dostęp do Instagrama trzyma serwis **Behold.so** (plan darmowy) – nie ma tokenów Meta do pilnowania.

```
Behold.so (feed JSON)  ← Natalia raz zalogowała tam Instagram
   ↑ raz na godzinę (≈744 pobrań/mies., limit darmowego planu: 1 200)
instagram-worker/  (Cloudflare Worker, https://ig.hairandhair.pl, osobny od voucherów)
 ├─ cron co godzinę → zapisuje posty w KV (magazyn workera)
 ├─ GET /posts      → lista postów: link, opis, adres zdjęcia
 └─ GET /img/<id>   → zdjęcie posta (tylko aktualne posty, tylko z behold.pictures)

strona: build wstawia posty z /posts do HTML, a skrypt w index.njk podmienia je na najnowsze w przeglądarce
```

- Odwiedzający łączą się tylko z ig.hairandhair.pl – nie z Behold ani z Instagramem (prywatność, limit Behold).
- Adres feedu Behold jest sekretem workera (`BEHOLD_FEED_URL`) – nie jest groźny, ale ktoś mógłby zużyć limit.
- Worker nie ma dostępu do bazy voucherów, kluczy Stripe ani poczty (osobny worker, osobny KV).
- Plan darmowy Behold aktualizuje feed raz dziennie – nowy post pojawi się na stronie w ciągu doby.

## Pierwsze uruchomienie (raz)

1. **Behold:** konto na https://behold.so → „Add source” → Instagram → zaloguj się na hairandhair_trycholog
   (zwykły login Instagrama). Potem „Add feed” → typ **JSON** → 6 postów → skopiuj adres feedu
   (`https://feeds.behold.so/...`).
2. **Worker** (w katalogu `instagram-worker/`):
   ```bash
   npm install
   npx wrangler kv namespace create IG       # wklej zwrócone id do wrangler.toml (kv_namespaces → id)
   npx wrangler deploy                       # tworzy też adres ig.hairandhair.pl
   npx wrangler secret put BEHOLD_FEED_URL   # wklej adres feedu, gdy zapyta
   ```
3. **Sprawdzenie:** w panelu Cloudflare (Workers → hair-and-hair-instagram → Settings → Triggers) „Trigger”
   crona albo poczekaj do pełnej godziny – https://ig.hairandhair.pl/posts zwraca listę postów.

## Gdy posty przestaną się aktualizować

- Logi: `cd instagram-worker && npx wrangler tail`.
- Panel Behold: czy źródło Instagram jest połączone (zmiana hasła na Instagramie potrafi je rozłączyć –
  wtedy „Reconnect”) i czy nie skończył się limit pobrań w miesiącu.

## Lokalnie

`npm run dev` strony pobiera posty z produkcyjnego https://ig.hairandhair.pl/posts. Podmiana na żywo
w przeglądarce nie działa na localhost (worker wpuszcza tylko hairandhair.pl) – zostają posty z buildu.
