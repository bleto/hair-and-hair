// Lata na stronie głównej (sekcja „O mnie”) – przeliczane przy każdym buildzie (deploy co poniedziałek).
const year = new Date().getFullYear();

export default {
  experience: year - 2017, // praca w zawodzie od 2017
  yearsInHH: year - 2021, // gabinet HAIR & HAIR od 2021
};
