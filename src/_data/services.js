export default {
  consultations: [
    {
      name: 'pricing.pricingConsultations.a',
      duration: '60min',
      price: '250 zł',
    },
    {
      name: 'pricing.pricingConsultations.b',
      duration: '30min',
      price: '150 zł',
    },
    {
      name: 'pricing.pricingConsultations.c',
      duration: '60min',
      price: '200 zł',
    },
    {
      name: 'pricing.pricingConsultations.d',
      duration: '30min',
      price: '100 zł',
    },
  ],
  treatments: [
    { name: 'pricing.pricingTreatments.a', duration: '60min', price: '220 zł' },
    { name: 'pricing.pricingTreatments.b', duration: '60min', price: '220 zł' },
    { name: 'pricing.pricingTreatments.c', duration: '90min', price: '320 zł' },
    { name: 'pricing.pricingTreatments.d', duration: '45min', price: '400 zł' },
  ],
  // Ceny = pole ceny w Booksy (decyzja 2026-12-09: aktualne są ceny z Booksy).
  // Botoks Spa ma w Booksy cenę „Zmienna” – nie da się go kupić jako voucher na usługę (tylko voucher kwotowy).
  hairShaft: [
    { name: 'pricing.hairShaft.a', duration: '90min', price: '220 zł' },
    { name: 'pricing.hairShaft.b', duration: '120min', price: '270 zł' },
    { name: 'pricing.hairShaft.c', duration: '105min', price: '400 zł' },
    { name: 'pricing.hairShaft.d', duration: '90min', price: 'zmienna' }, // w cenniku: pricing.variablePrice
  ],
  // Pakiety startowe (cennik + voucher) – ceny z Booksy; oldPrice = suma cen usług kupowanych osobno (na stronie: „osobno X zł · oszczędzasz Y zł”, bez przekreślania).
  packages: [
    { name: 'pricing.startingPacks.package1.name', icon: 'icon-spa-candles', duration: '120min', price: '450 zł', oldPrice: '470 zł' },
    { name: 'pricing.startingPacks.package2.name', icon: 'icon-flower', duration: '120min', price: '440 zł', oldPrice: '470 zł' },
    { name: 'pricing.startingPacks.package3.name', icon: 'icon-spa-1', duration: '150min', price: '490 zł', oldPrice: '570 zł' },
    { name: 'pricing.startingPacks.package4.name', icon: 'icon-spa-candles', duration: '150min', price: '570 zł', oldPrice: '630 zł' },
  ],
  headSpa: [
    { name: 'pricing.headSPA.a', duration: '105min', price: '450 zł' },
    { name: 'pricing.headSPA.b', duration: '105min', price: '450 zł' },
    { name: 'pricing.headSPA.c', duration: '75min', price: '380 zł' },
    { name: 'pricing.headSPA.d', duration: '60min', price: '380 zł' },
  ],
};
