import { DAY_FROM, DAY_TO } from '@/utils/data/landing/dayBoard';

// Un ciclo del tablero: el día de DAY_FROM a DAY_TO, quieto al final y de regreso al inicio.
export const DAY_MS = 20000;

export const HOLD_MS = 1800;

export const REWIND_MS = 1100;

// La hora en la que se queda quieto con «reducir movimiento» (13:48).
export const DAY_STILL = 13.8;

// Fórmulas CSS a partir de `--t`, la hora del ciclo: el navegador las recalcula sin volver a pintar el componente.
export const pct = (h: number) => `${((h - DAY_FROM) / (DAY_TO - DAY_FROM)) * 100}%`;

export const span = (a: number, b: number) => `calc((clamp(${a}, var(--t), ${b}) - ${a}) / ${DAY_TO - DAY_FROM} * 100%)`;

// 0 antes de la hora y 1 después, con un fundido corto.
export const after = (h: number) => `clamp(0, (var(--t) - ${h}) * 6, 1)`;
