import { TRIPLE_MAX, WEEK } from '@/utils/data/landing/law';

/** Horas extra de una semana: dobles hasta el tope del año y triples después (arts. 66 y 68 de la LFT). */
export function overtime(year: number, worked: number, daily: number, shift: number) {
  const { hours, extra } = WEEK.find((w) => w.year === year)!;
  const over = Math.max(0, worked - hours);
  const double = Math.min(over, extra);
  const triple = over - double;
  const hour = shift ? daily / shift : 0;
  return { limit: hours, double, triple, hour, pay: hour * (double * 2 + triple * 3), illegal: triple > TRIPLE_MAX };
}

export const weekday = (month: number, day: number) => new Date(Date.UTC(2027, month - 1, day)).getUTCDay();
