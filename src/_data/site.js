export default {
  year: new Date().getFullYear(),
  siteTitle: 'Hair and hair',
  siteDescription: 'Hair and hair - gabinet trychologiczny',
  // Nazwa firmy dokładnie jak w wizytówce Google – Google łączy stronę z wizytówką po nazwie, adresie i telefonie.
  businessName: 'HAIR&HAIR Gabinet Trychologiczny Natalia Kuklińska',
  // Dane firmy do regulaminu i polityki prywatności (z polityki prywatności PDF, 01.01.2026)
  // Od kiedy obowiązują regulamin i polityka prywatności (po zmianie treści – nowa data)
  legalFrom: { pl: '09.12.2026 r.', en: '9 December 2026' }, // regulamin
  privacyFrom: { pl: '22.12.2026 r.', en: '22 December 2026' }, // polityka prywatności: + pomiar Google Ads – ustaw datę wdrożenia
  company: { owner: 'Natalia Kuklińska', address: 'ul. Ruczaj 17a lok. LU B, 30-409 Kraków', nip: '9452246247', regon: '389500445' },
  instagramFeed: 'https://ig.hairandhair.pl/posts', // posty z Instagrama (instagram-worker/)
  googleCid: '14974353597104021963', // identyfikator wizytówki Google (z ramki mapy)
  // Link „Napisz opinię” z profilu firmy w Google (Poproś o opinie). Pusty = /opinia/ otwiera wizytówkę w Mapach.
  reviewUrl: '',
  siteUrl: 'https://hairandhair.pl',
  siteLanguage: 'pl',
  email: 'kontakt@hairandhair.pl', // przekierowanie ImprovMX → info.hairandhair@gmail.com (od 2026-12-09)
  phone: '+48571092150',
  address: 'ul. Ruczaj 17A lokal B, 30-409 Kraków',
  ga4MeasurementId: 'G-X7FFFQPDCN', // wpisz prawdziwe ID GA4 (G-...), pusty = GA wyłączone
  googleMapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2563.2264175079677!2d19.918989076607556!3d50.02585307151417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47165d9596e1a46b%3A0xcfcf9742507a61cb!2sHAIR%26HAIR%20Gabinet%20Trychologiczny%20Natalia%20Kukli%C5%84ska!5e0!3m2!1spl!2spl!4v1742915504296!5m2!1spl!2spl',
  links: {
    instagram: 'https://www.instagram.com/hairandhair_trycholog',
    facebook: 'https://www.facebook.com/etrycholog',
    booksy: 'https://booksy.com/pl-pl/96326_hair-hair-gabinet-trychologiczny_salon-kosmetyczny_8820_krakow',
  },
};
