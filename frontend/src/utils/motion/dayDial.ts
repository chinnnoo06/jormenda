import { DAY } from '@/utils/data/landing/day';

export const LAST = DAY.length - 1;

/** Cada hora se queda quieta la mitad de su tramo y gira en la otra mitad. */
export const STOPS = DAY.flatMap((_, i) => [i / DAY.length + (i ? 0.03 : 0), (i + 1) / DAY.length - (i < LAST ? 0.05 : 0)]);

export const ANGLES = DAY.flatMap((d) => [-d.at * 15, -d.at * 15]);

export const DIAL_SPRING = { stiffness: 90, damping: 22 };
