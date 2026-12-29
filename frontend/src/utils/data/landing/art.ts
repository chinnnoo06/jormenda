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
  ['mié 09:12', 'Administración', 'la corrigió a 17:30'],
  ['mié 09:40', PEOPLE[0], 'aceptó el cambio'],
];

export const TEAM_ROWS: [string, string, TMarkState][] = [[PEOPLE[0], '07:58', 'Aceptada'], [PEOPLE[1], '08:10', 'Registrada'], [PEOPLE[2], '06:00', 'Por aceptar'], [PEOPLE[3], '09:00', 'Aceptada']];

export const DEAL_POINTS = ['Marcas entrada, descansos y salida', 'Ves las mismas horas que tu patrón', 'Aceptas o impugnas cada corrección'];

/** Total por persona, en barras. */
export const WEEK_TOTALS: [number, string][] = [[2650, '44:10'], [2500, '41:40'], [2590, '43:10'], [2380, '39:40']];

export const PHASES = ['Registrar entrada', 'Iniciar pausa', 'Terminar pausa', 'Registrar salida', 'Jornada completa'];

export const SAMPLE_DAY = ['08:02', '13:00', '13:40', '17:04'];
