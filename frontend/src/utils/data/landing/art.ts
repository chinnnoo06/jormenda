import type { TMarkState, TPerson } from '@/types/landing/art';
import { WEEK } from '@/utils/data/landing/law';

/** Personas ficticias; los retratos son fotos de stock. */
export const FACES = {
  luis: ['Luis Hernández', 'conductor-cerca'],
  jorge: ['Jorge Ramírez', 'obra-frente-cerca'],
  marisol: ['Marisol Vega', 'comercio-cerca'],
  carmen: ['Carmen Ortiz', 'celular-sonrisa-cerca'],
  andres: ['Andrés Molina', 'cocinero-cerca'],
} as const;

export const OVERTIME_YEAR = WEEK[1];

export const WEEK_LETTERS = ['L', 'M', 'M', 'J', 'V'];

export const CREW: TPerson[] = ['luis', 'jorge', 'marisol', 'carmen'];

export const PEOPLE = CREW.map((w) => FACES[w][0]);

export const TEAM = PEOPLE.slice(0, 3);

export const WEEK_CELLS = ['8:22', '8:52', '8:16', '8:00', '8:10', '8:05', '8:30', '8:12', '8:40', '8:00', '9:02', '8:10', '8:00', '8:20', '8:15'];

export const LOG_ROWS = [
  ['mar 17:04', PEOPLE[0], 'registró su salida'],
  ['mié 9:12', 'Administración', 'la corrigió a 17:30'],
  ['mié 9:40', PEOPLE[0], 'aceptó el cambio'],
];

export const TEAM_ROWS: [string, string, TMarkState][] = [[PEOPLE[0], 'Desde 7:58', 'Trabajando'], [PEOPLE[1], 'Desde 13:10', 'En descanso'], [PEOPLE[2], 'Salió a las 14:00', 'Fuera de turno'], [PEOPLE[3], 'Desde 9:00', 'Trabajando']];

export const DEAL_POINTS = ['Marcas entrada, descansos y salida', 'Ves las mismas horas que tu patrón', 'Aceptas o impugnas cada corrección'];

/** Total por persona, en barras. */
export const WEEK_TOTALS = [2650, 2500, 2590, 2380];

export const PHASES = ['Registrar entrada', 'Iniciar descanso', 'Terminar descanso', 'Registrar salida', 'Jornada completa'];

export const SAMPLE_DAY = ['8:02', '13:00', '13:40', '17:04'];
