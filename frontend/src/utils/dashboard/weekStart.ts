import { WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';

// Fechas locales («2027-01-17») con aritmética en UTC, para que la zona del navegador no las mueva.
const toUtc = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
};

export const addDays = (date: string, days: number) => {
  const utc = toUtc(date);
  utc.setUTCDate(utc.getUTCDate() + days);
  return utc.toISOString().slice(0, 10);
};

// lunes = 0 … domingo = 6, en el orden de WEEK_DAY_OPTIONS.
const weekDayIndex = (date: string) => (toUtc(date).getUTCDay() + 6) % 7;

// La primera fecha, desde «from» (incluida), que cae en ese día.
const nextDateOnWeekDay = (from: string, weekDay: string) => {
  const target = WEEK_DAY_OPTIONS.findIndex((day) => day.value === weekDay);
  return addDays(from, (target - weekDayIndex(from) + 7) % 7);
};

// Igual que CompanyWeekStartService.scheduleWeekStart del backend: la semana en curso termina con el corte actual
// y el nuevo día aplica desde su primera fecha después de ese corte. Los días de en medio son una semana corta.
export const getWeekStartChange = (today: string, currentDay: string, newDay: string) => {
  const afterCurrentWeek = nextDateOnWeekDay(addDays(today, 1), currentDay);
  const effectiveFrom = nextDateOnWeekDay(afterCurrentWeek, newDay);
  const shortWeekDays = Math.round((toUtc(effectiveFrom).getTime() - toUtc(afterCurrentWeek).getTime()) / 86_400_000);

  return { effectiveFrom, shortWeek: shortWeekDays > 0 ? { from: afterCurrentWeek, to: addDays(effectiveFrom, -1), days: shortWeekDays } : null };
};

// La última semana completa antes de hoy, con el día de inicio actual (sin contar un cambio programado ni una semana corta).
export const getLastFinishedWeek = (today: string, weekDay: string) => {
  const target = WEEK_DAY_OPTIONS.findIndex((day) => day.value === weekDay);
  const currentStart = addDays(today, -((weekDayIndex(today) - target + 7) % 7));
  return { from: addDays(currentStart, -7), to: addDays(currentStart, -1) };
};

export const getWeekDayLabel = (weekDay: string) => WEEK_DAY_OPTIONS.find((day) => day.value === weekDay)?.label ?? weekDay;
