import type { TMarkItem } from '@/types/landing/sections';
import { WEEK } from '@/utils/data/landing/law';

export const LAW_DUTIES = [
  ['Registrar', 'La hora de inicio y de fin, las horas ordinarias y extra, y las incidencias de cada persona, de manera electrónica.'],
  ['Conservar y entregar', 'Guardar al menos el último año, y uno más al terminar la relación laboral. Se entrega cuando la autoridad lo pida.'],
  ['Sin aparato obligatorio', 'La ley no exige una tecnología específica ni comprar un checador biométrico.'],
];

const [Y2026, Y2027, Y2028, Y2029, Y2030] = WEEK;

export const LAW_WEEK_STORY: TMarkItem[] = [
  { mark: `${Y2026.hours} h`, title: `${Y2026.year}`, text: `El punto de partida: ${Y2026.hours} horas a la semana y hasta ${Y2026.extra} horas extra dobles.` },
  { mark: `${Y2027.hours} h`, title: `${Y2027.year}`, text: `Desde el 1 de enero. Un turno de ${Y2026.hours} horas ya deja ${Y2026.hours - Y2027.hours} horas extra cada semana.` },
  { mark: `${Y2028.hours} h`, title: `${Y2028.year}`, text: `Dos horas menos, y el tope de dobles sube a ${Y2028.extra}.` },
  { mark: `${Y2029.hours} h`, title: `${Y2029.year}`, text: `Otras dos horas menos. El tope de dobles llega a ${Y2029.extra}.` },
  { mark: `${Y2030.hours} h`, title: `${Y2030.year}`, text: `La semana de ${Y2030.hours} horas, con hasta ${Y2030.extra} horas extra dobles. Lo que pase de ahí se paga triple.` },
];
