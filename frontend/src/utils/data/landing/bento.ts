import type { TBentoSwap, TReportDay } from '@/types/landing/bento';
import type { TPerson } from '@/types/landing/art';

export const LIVE_FEED: [TPerson, string, string][] = [
  ['luis', 'registró su entrada', '5:10'],
  ['jorge', 'registró su entrada', '7:00'],
  ['andres', 'empezó en cocina', '8:30'],
  ['marisol', 'abrió la tienda', '10:00'],
  ['jorge', 'salió a comer', '12:00'],
  ['luis', 'terminó su jornada', '14:20'],
];

export const LIVE_FEED_ROWS = 4;

export const OVERTIME_USED = 7;

export const NO_EQUIPMENT: TBentoSwap[] = [
  { label: 'Checador en la pared', kept: false },
  { label: 'Instalación', kept: false },
  { label: 'El celular de cada quien', kept: true },
];

export const REPORT_DAYS: TReportDay[] = [
  { day: 'Lun 11', entry: '8:02', exit: '17:04', minutes: 502 },
  { day: 'Mar 12', entry: '7:58', exit: '17:30*', minutes: 532 },
  { day: 'Mié 13', entry: '8:05', exit: '17:01', minutes: 496 },
  { day: 'Jue 14', entry: '8:00', exit: '16:50', minutes: 490 },
  { day: 'Vie 15', entry: '8:04', exit: '17:14', minutes: 510 },
];
