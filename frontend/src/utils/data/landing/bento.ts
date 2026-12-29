import type { TPerson } from '@/types/landing/art';

/** Piezas grandes del mosaico. Personas y horas de ejemplo; todo en em. */
export const LIVE_FEED: [TPerson, string, string][] = [
  ['luis', 'registró su entrada', '05:10'],
  ['jorge', 'registró su entrada', '07:00'],
  ['andres', 'empezó en cocina', '08:30'],
  ['marisol', 'abrió la tienda', '10:00'],
  ['jorge', 'salió a comer', '12:00'],
  ['luis', 'terminó su jornada', '14:20'],
];

export const LIVE_FEED_ROWS = 4;

export const OVERTIME_USED = 7;

export const REPORT_DAYS = [['Lun 11', '08:02', '17:04', '8:22'], ['Mar 12', '07:58', '17:30*', '8:52'], ['Mié 13', '08:05', '17:01', '8:16'], ['Jue 14', '08:00', '16:50', '8:10'], ['Vie 15', '08:04', '17:14', '8:30']];
