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

const vouchers = {
  published: false,
  // Kreator na /shop/vouchers/ – usługi i ceny z services.js. Warunki (ważność itd.) w i18n: shop.vouchers.*
  // Katalog, ważność i cena wysyłki: lib/voucher-catalog.js (wspólne z serwerem płatności w worker/)
  validMonths,
  // „4 miesiące” / „5 miesięcy” – do tekstów strony i regulaminu
  validFor: { pl: `${validMonths} ${plMonths(validMonths)}`, en: `${validMonths} month${validMonths === 1 ? '' : 's'}` },
  lockerPrice,
  // Serwer płatności (worker/). Lokalnie `cd worker && npm run dev`. Pusty = przycisk otwiera e-mail z zamówieniem.
  // ⚠️ Po wdrożeniu Workera wpisz jego adres (SHOP_SETUP.md), np. 'https://hair-and-hair-vouchers.<konto>.workers.dev'
  api: DEV ? 'http://localhost:8787' : '',
};

const trainings = {
  published: false,
  // Pusta lista = strona pokazuje „nowe terminy wkrótce” + zapis na listę mailem.
  // ⚠️ Poniższy wpis to PRZYKŁAD układu – podmień na prawdziwe szkolenie albo usuń.
  items: [
    {
      title: 'PRZYKŁAD: Trichoskopia w praktyce – szkolenie dla kosmetologów',
      audience: 'kosmetolodzy, fryzjerzy, osoby rozpoczynające pracę w trychologii',
      date: '[termin]',
      place: 'Kraków, gabinet Hair & Hair',
      duration: '1 dzień (8 godzin)',
      price: '[cena] zł',
      program: [
        '[punkt programu 1]',
        '[punkt programu 2]',
        '[punkt programu 3]',
      ],
      paymentLink: '',
    },
  ],
};

export default {
  vouchers: {
    ...vouchers,
    visible: visible(vouchers),
    locales: visible(vouchers) ? ['pl', 'en'] : [],
    catalog: voucherCatalog,
    minAmount,
  },
  trainings: { ...trainings, visible: visible(trainings), locales: visible(trainings) ? ['pl'] : [] },
};
