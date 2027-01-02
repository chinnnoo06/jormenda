// Bucle de cada ilustración para `useLoop`: pasos, ms por paso y pasos de espera al final.
// Las que cuentan sus datos (live, overtime) no llevan pasos: salen de la lista.
export const LOOP = {
  clock: { steps: 3, ms: 1200 },
  day: { steps: 4, ms: 1000 },
  deal: { steps: 5, ms: 750 },
  week: { steps: 16, ms: 170, hold: 14 },
  hours: { steps: 26, ms: 60, hold: 40 },
  extra: { steps: 8, ms: 160, hold: 14 },
  correction: { steps: 4, ms: 1100 },
  team: { steps: 4, ms: 1100, hold: 0 },
  log: { steps: 4, ms: 900 },
  report: { steps: 5, ms: 450, hold: 6 },
  folder: { steps: 4, ms: 700, hold: 3 },
  marked: { steps: 3, ms: 900, hold: 4 },
  agreement: { steps: 4, ms: 1200, hold: 2 },
  live: { ms: 1500, hold: 1 },
  overtime: { ms: 260, hold: 12 },
  sheet: { steps: 7, ms: 380, hold: 10 },
  totals: { steps: 5, ms: 350, hold: 8 },
  messages: { steps: 3, ms: 1100 },
  same: { steps: 4, ms: 900, hold: 5 },
} as const;
