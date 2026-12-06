// Liczniki na stronie głównej - przeliczane przy każdym buildzie (deploy co poniedziałek).
const now = new Date();
const daysSince = (date) => Math.floor((now - new Date(date)) / 86400000);

// ponytail: liniowy przyrost od daty bazowej; gdy znasz prawdziwe liczby, ustaw nową bazę i datę
const grow = (base, since, everyDays, step) =>
  base + Math.floor(daysSince(since) / everyDays) * step;

export default {
  experience: now.getFullYear() - 2016,
  yearsInHH: now.getFullYear() - 2022,
  headSpa: grow(150, '2026-12-06', 3, 2), // +2 co 3 dni
  consultations: grow(4000, '2026-12-06', 3, 4), // +4 co 3 dni
};
