// Bucle de cada ilustración: [pasos, ms por paso, pasos de espera al final] para `useLoop`.
// Las que cuentan sus datos (live, overtime) solo llevan [ms, espera]: los pasos salen de la lista.
export const LOOP = {
  clock: [3, 1200],
  day: [4, 1000],
  deal: [5, 750],
  week: [16, 170, 14],
  hours: [26, 60, 40],
  extra: [8, 160, 14],
  correction: [4, 1100],
  team: [4, 1100, 0],
  log: [4, 900],
  report: [5, 450, 6],
  folder: [4, 700, 3],
  marked: [3, 900, 4],
  agreement: [4, 1200, 2],
  live: [1500, 1],
  overtime: [260, 12],
  sheet: [7, 380, 10],
  totals: [5, 350, 8],
  messages: [3, 1100],
  same: [4, 900, 5],
} as const;
