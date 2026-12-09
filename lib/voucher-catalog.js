// Katalog voucherów – wspólny dla strony (src/_data/shop.js → kreator) i serwera płatności (worker/).
// Serwer liczy ceny tylko stąd, więc zmiana cennika w services.js działa w obu miejscach.
// Bez `process` i Node API – plik jest też pakowany do Cloudflare Workera.

import services from '../src/_data/services.js';
import pl from '../src/_data/i18n/pl.js';
import en from '../src/_data/i18n/en.js';

export const validMonths = 4; // miesiące od dnia zakupu (decyzja 2026-12-07); po zmianie wdrożyć też Workera
// zł, wysyłka wersji papierowej do Paczkomatu InPost – cennik InPost dla najmniejszej paczki (gabaryt A), 2026-12-09.
// ponytail: stała kwota; InPost nie ma publicznego API z cenami – przy zmianie cennika popraw ręcznie.
export const lockerPrice = 16.99;

// id = grupa + indeks (np. t0), nazwy PL/EN z i18n, cena jako liczba.
const name = (key, dict) => key.split('.').reduce((o, k) => o?.[k], dict) ?? key;
// Kolejność = kolejność zakładek w kreatorze (pierwsza otwarta domyślnie).
const groups = [
  ['t', 'treatments', 'pricing.pricingTreatments.title'],
  ['c', 'consultations', 'pricing.pricingConsultations.title'],
  ['h', 'headSpa', 'pricing.headSPA.title'],
  ['w', 'hairShaft', 'pricing.hairShaft.short'], // krótka nazwa – mieści się w zakładce kreatora
  ['p', 'packages', 'pricing.startingPacks.title'],
];
// Konsultacje kontrolne tylko dla osób po pierwszej wizycie – nie na prezent.
// Mezoterapia mikroigłowa wymaga wcześniejszej konsultacji (przeciwwskazania) – też nie na prezent.
const notForVouchers = ['pricing.pricingConsultations.b', 'pricing.pricingConsultations.d', 'pricing.pricingTreatments.d'];
export const catalog = groups.map(([prefix, key, title]) => ({
  title: { pl: name(title, pl), en: name(title, en) },
  items: services[key]
    .map((s, i) => ({
      id: prefix + i, // indeks z services.js – stały, nawet gdy coś jest wykluczone
      key: s.name,
      name: { pl: name(s.name, pl), en: name(s.name, en) },
      duration: s.duration,
      price: parseInt(s.price, 10),
    }))
    .filter((i) => !notForVouchers.includes(i.key) && Number.isFinite(i.price)) // bez stałej ceny (np. „cena zmienna”) – tylko voucher kwotowy
    .map(({ key, ...i }) => i),
}));
export const minAmount = Math.min(...catalog.flatMap((g) => g.items.map((i) => i.price)));

