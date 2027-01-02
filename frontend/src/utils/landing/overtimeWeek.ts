import { OVERTIME_RULES, TRIPLE_MAX, WEEK, WEEK_DAYS } from '@/utils/data/landing/law';

type TOvertimeWeek = {
  limit: number;
  doubleCap: number;
  ordinary: number;
  double: number;
  triple: number;
  hour: number;
  pay: number;
  warnings: string[];
  days: { worked: number; ordinary: number; extra: number }[];
};

const join = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} y ${names.at(-1)}` : names[0]);

// La misma regla que `calculateWeek` del backend, para una semana diurna: día por día, en orden, lo que pasa del límite diario
// o lo que ya no cabe en el tope semanal es extra; las primeras extra de la semana son dobles hasta el tope del año y las demás, triples.
export const calculateOvertimeWeek = (year: number, hours: number[], daily: number): TOvertimeWeek => {
  const { hours: limit, extra: doubleCap } = WEEK.find((w) => w.year === year) ?? WEEK[WEEK.length - 1];
  const { dailyLimit, dayExtraMax, dayTotalMax, extraDaysMax, warningTolerance } = OVERTIME_RULES;

  let remaining = limit;
  const days = hours.map((worked) => {
    const fits = Math.min(worked, dailyLimit, remaining);
    remaining -= fits;
    return { worked, ordinary: fits, extra: worked - fits };
  });

  const ordinary = days.reduce((sum, d) => sum + d.ordinary, 0);
  const extra = days.reduce((sum, d) => sum + d.extra, 0);
  const double = Math.min(extra, doubleCap);
  const triple = extra - double;
  const hour = daily / dailyLimit;

  const warnings: string[] = [];
  if (triple > TRIPLE_MAX) warnings.push(`Pasa de ${doubleCap + TRIPLE_MAX} h extra en la semana: excede lo que permite la ley. Se pagan triples, pero hay que ajustar el turno.`);
  else if (triple > 0) warnings.push(`Pasó el tope de ${doubleCap} h dobles del año: lo que sigue se paga triple.`);

  const extraDays = days.filter((d) => d.extra > warningTolerance).length;
  if (extraDays > extraDaysMax) warnings.push(`Hubo horas extra en ${extraDays} días; la ley permite ${extraDaysMax} por semana como máximo.`);

  const longExtra = WEEK_DAYS.filter((_, i) => days[i].extra > dayExtraMax);
  if (longExtra.length) warnings.push(`${join(longExtra)}: más de ${dayExtraMax} h extra en un día.`);

  const longDay = WEEK_DAYS.filter((_, i) => days[i].worked > dayTotalMax);
  if (longDay.length) warnings.push(`${join(longDay)}: más de ${dayTotalMax} h en total en un día.`);

  return { limit, doubleCap, ordinary, double, triple, hour, pay: hour * (double * 2 + triple * 3), warnings, days };
};
