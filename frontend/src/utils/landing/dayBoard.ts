import { DAY_FROM, DAY_TO } from '@/utils/data/landing/dayBoard';

export const pct = (h: number) => `${((h - DAY_FROM) / (DAY_TO - DAY_FROM)) * 100}%`;

export const span = (a: number, b: number) => `calc((clamp(${a}, var(--t), ${b}) - ${a}) / ${DAY_TO - DAY_FROM} * 100%)`;

/** 0 antes de la hora, 1 después, con un fundido corto. */
export const after = (h: number) => `clamp(0, (var(--t) - ${h}) * 6, 1)`;

export const hhmm = (h: number) => {
  const m = Math.round(h * 60);
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};
