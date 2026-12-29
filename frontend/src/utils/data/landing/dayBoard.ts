import type { TPerson } from '@/types/landing/art';

export const DAY_FROM = 5;

export const DAY_TO = 21;

export const DAY_STILL = 13.8;

/** Horas en decimal. `pause`: inicio y fin del descanso. */
export const SHIFTS: { who: TPerson; role: string; in: number; out: number; pause: [number, number]; tone: string }[] = [
  { who: 'luis', role: 'Operador', in: 5.17, out: 14.33, pause: [9.5, 10.25], tone: 'bg-landing-brand text-white' },
  { who: 'jorge', role: 'Obra', in: 7, out: 16, pause: [12, 13], tone: 'bg-landing-ink text-white' },
  { who: 'andres', role: 'Cocina', in: 8.5, out: 17.5, pause: [14, 15], tone: 'bg-landing-sun text-landing-ink' },
  { who: 'marisol', role: 'Tienda', in: 10, out: 19, pause: [15, 16], tone: 'bg-landing-badge text-landing-badge-ink' },
];

export const DAY_HOURS = [6, 8, 10, 12, 14, 16, 18, 20];
