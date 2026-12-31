// Cuándo empiezan a apagarse los cuadros: con un tercio de la semana a la vista, una sola vez.
export const statsInView = { once: true, amount: 0.35 } as const;

// Retraso de cada cuadro que se apaga: primero espera `start`, cada año entra `perYear` después del anterior y dentro
// del año los cuadros se apagan uno por uno cada `perSquare`.
const STATS_DELAY = { start: 300, perYear: 220, perSquare: 70 };

export const squareDelay = (year: number, square: number, hours: number) =>
  `${STATS_DELAY.start + year * STATS_DELAY.perYear + (square - hours) * STATS_DELAY.perSquare}ms`;
