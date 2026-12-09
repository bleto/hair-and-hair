// Poradniki PDF sprzedawane przez Stripe Payment Links. Instrukcja: SHOP_SETUP.md
//
// Jak dodać poradnik: dopisz wpis do `items`. Wersje językowe (`pl`, `en`) są opcjonalne –
// wpis bez `en` nie pokaże się na /en/guides/.
// `description` – krótki opis na kafelku, `contents` – lista „co zawiera” na podstronie /guides/<slug>/.
// Bez `paymentLink` poradnik wyświetla się jako „Wkrótce”.
//
// ⚠️ Repo jest publiczne: NIE wpisuj tu `downloadUrl` ani `thankYouToken` (build się zatrzyma).
// Idą do sekretu GUIDES_SECRETS (GitHub Secrets + lokalnie .env) – patrz lib/guides.js i SHOP_SETUP.md.
// Z `paymentLink` oba sekrety są wymagane. Strona z podziękowaniem: /guides/thanks-<thankYouToken>/

import { validateGuides, thankYouPages, guidePages, mergeSecrets } from '../../lib/guides.js';
import shop from './shop.js';

const publicItems = [
  {
    slug: 'home-hair-care',
    cover: '/assets/images/resources/treatments.webp',
    pl: {
      title: 'Pielęgnacja włosów w domu',
      description: 'Praktyczny poradnik: jak dbać o skórę głowy i włosy na co dzień.',
      contents: [
        'Jak rozpoznać typ skóry głowy i dobrać do niego szampon',
        'Prawidłowe mycie i suszenie włosów krok po kroku',
        'Domowy masaż skóry głowy',
        'Najczęstsze błędy w pielęgnacji i jak ich unikać',
      ],
      price: 49,
    },
    en: {
      title: 'Hair care at home',
      description: 'A practical guide to everyday scalp and hair care.',
      contents: [
        'How to recognise your scalp type and choose the right shampoo',
        'Washing and drying your hair the right way, step by step',
        'Scalp massage at home',
        'The most common hair care mistakes and how to avoid them',
      ],
      price: 49,
    },
  },
];

const items = mergeSecrets(publicItems, process.env.GUIDES_SECRETS);
validateGuides(items);

// items/pages bez sekretów – trafiają do szablonów list i podstron
// Dział ukryty (shop.js → materials.published: false) = żadnych stron poradników w buildzie produkcyjnym.
const on = shop.materials.visible;
export default { items: publicItems, pages: on ? guidePages(items) : [], thankYouPages: on ? thankYouPages(items) : [] };
