// Sklep: /shop/ (kafelki działów), /shop/materials/ (poradniki PDF – dane w guides.js),
// /shop/vouchers/ (vouchery prezentowe), /shop/trainings/ (szkolenia, tylko PL).
//
// `published: false` = szkic: dział widoczny tylko w `npm run dev` (z banerem „SZKIC”),
// nie trafia do builda produkcyjnego, menu ani sitemapy. Po akceptacji zmień na `true`.
//
// Szkolenia: `paymentLink` – Stripe Payment Link (instrukcja: SHOP_SETUP.md). Bez linku przycisk otwiera e-mail.

import { catalog as voucherCatalog, minAmount, validMonths, lockerPrice } from '../../lib/voucher-catalog.js';

const DEV = ['serve', 'watch'].includes(process.env.ELEVENTY_RUN_MODE);
const plMonths = (n) => (n === 1 ? 'miesiąc' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'miesiące' : 'miesięcy');
const visible = (section) => section.published || DEV;
const today = new Date().toISOString().slice(0, 10);
// Atrybuty elementu widocznego tylko od–do (włącznie). Przed startem w chwili builda – `hidden`;
// skrypt w footer.njk usuwa element poza oknem dat i odkrywa go w oknie.
const dateAttrs = (from, until) => `data-from="${from}" data-until="${until}"${from > today ? ' hidden' : ''}`;

// Materiały (poradniki PDF, dane: guides.js) – ukryte do czasu publikacji poradników (decyzja 2026-12-09).
const materials = { published: false };

const vouchers = {
  published: true,
  // Kampania okazjonalna (teraz: Walentynki) od `promoFrom` do `promoUntil` włącznie: pierwszy slajd na stronie
  // głównej, pasek na górze stron i notka na /shop/vouchers/. Pojawia się i znika sama, także bez nowego builda
  // (skrypt w footer.njk). Teksty: promoBar, home.slider.promo, shop.vouchers.promoNote. '' = wyłączone.
  // Następna okazja: zmień daty i te teksty.
  promoFrom: '2027-01-26',
  promoUntil: '2027-02-14',
  // Przy opcji Paczkomat w tych dniach: „nie gwarantujemy dostawy przed okazją” (builder.deliveryLockerPromo).
  // Wysyłka do 2 dni roboczych + dostawa – zamówienia po 8.02 mogą nie zdążyć na 14.02 (niedziela).
  lockerWarnFrom: '2027-02-09',
  lockerWarnUntil: '2027-02-14',
  // Kreator na /shop/vouchers/ – usługi i ceny z services.js. Warunki (ważność itd.) w i18n: shop.vouchers.*
  // Katalog, ważność i cena wysyłki: lib/voucher-catalog.js (wspólne z serwerem płatności w worker/)
  validMonths,
  // „4 miesiące” / „5 miesięcy” – do tekstów strony i regulaminu
  validFor: { pl: `${validMonths} ${plMonths(validMonths)}`, en: `${validMonths} month${validMonths === 1 ? '' : 's'}` },
  lockerPrice,
  lockerPriceText: lockerPrice.toFixed(2).replace('.', ','), // „16,99” – do tekstów strony i regulaminu
  // Serwer płatności (worker/, Cloudflare). Lokalnie `cd worker && npm run dev`. Pusty = przycisk otwiera e-mail z zamówieniem.
  api: DEV ? 'http://localhost:8787' : 'https://api.hairandhair.pl',
};

const trainings = {
  published: true,
  // Pusta lista = strona pokazuje „nowe terminy wkrótce” + zapis na listę mailem.
  items: [
    {
      // Zapisy i płatności prowadzi akademia Manualni (Natalia dostaje 50% od kursanta).
      // UTM w linku pozwala akademii policzyć osoby przysłane z tej strony.
      title: 'Kurs Head Spa w ujęciu trychologicznym',
      audience:
        'kosmetolodzy, fryzjerzy, trycholodzy, masażyści i osoby z branży SPA, które chcą wprowadzić Head Spa do oferty – a także osoby, które zmieniają ścieżkę zawodową',
      date: 'ok. 2 terminy w miesiącu – aktualna lista na stronie zapisów',
      place: 'Kraków, gabinet Hair & Hair (ul. Ruczaj 17A lok. B)',
      duration: '2 dni, 16 godzin praktyki (9:00–17:00)',
      price: '3 999 zł (zaliczka 400 zł)',
      program: [
        'Analiza skóry głowy przed zabiegiem i rozpoznawanie jej potrzeb',
        'Dobór preparatów i technik do różnych typów skóry głowy',
        'Zabieg Head Spa krok po kroku – od przygotowania do zakończenia rytuału',
        'Jak połączyć relaks z realnym wsparciem kondycji skóry głowy i włosów',
        'Najczęstsze błędy w pracy ze skórą głowy i jak ich unikać',
        'Jakość usługi i doświadczenie klienta, które sprawia, że wraca',
        'Po kursie: certyfikat, konsultacja wdrożeniowa i grupa absolwentów',
      ],
      paymentLink: 'https://manualni.com/kurs/head-spa/?utm_source=hairandhair.pl&utm_medium=referral&utm_campaign=head-spa',
    },
  ],
};

export default {
  materials: { ...materials, visible: visible(materials), locales: visible(materials) ? ['pl', 'en'] : [] },
  vouchers: {
    ...vouchers,
    visible: visible(vouchers),
    promoActive: vouchers.published && Boolean(vouchers.promoFrom) && vouchers.promoUntil >= today,
    promoAttrs: dateAttrs(vouchers.promoFrom, vouchers.promoUntil),
    lockerWarnActive: Boolean(vouchers.lockerWarnFrom) && vouchers.lockerWarnUntil >= today,
    lockerWarnAttrs: dateAttrs(vouchers.lockerWarnFrom, vouchers.lockerWarnUntil),
    locales: visible(vouchers) ? ['pl', 'en'] : [],
    catalog: voucherCatalog,
    minAmount,
  },
  trainings: { ...trainings, visible: visible(trainings), locales: visible(trainings) ? ['pl'] : [] },
};
