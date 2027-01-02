import type { TFaqItem } from '@/types/landing/sections';

// Semana del 4 al 8 de enero de 2027. Horas = salida − entrada, menos la pausa solo si pasa de 60 min (art. 63).
export const RECORD_SAMPLE = [
  ['Lun 4', '08:02', '13:00', '13:30', '16:04', '8:02'],
  ['Mar 5', '07:58', '13:05', '13:35', '16:10', '8:12'],
  ['Mié 6', '08:00', '13:00', '13:40', '16:00', '8:00'],
  ['Jue 7', '08:05', '13:10', '13:40', '16:05', '8:00'],
  ['Vie 8', '07:55', '12:30', '14:00', '17:00', '7:35'],
];

export const RECORD_ROWS: [string, string][] = [
  ['Una hoja por persona y por mes', 'Escribe la empresa, el nombre, el puesto y el mes antes de empezar.'],
  ['La hora real, el mismo día', 'Entrada, inicio y fin de la pausa y salida, en formato de 24 horas (08:02). La hora en que pasó, no la que tocaba.'],
  ['La pausa corta cuenta', 'Si dura una hora o menos, la hoja no la resta: es tiempo trabajado. Si pasa de una hora, se resta completa.'],
  ['Si corriges, di por qué', 'Anota el motivo en la última columna, para que se sepa qué cambió.'],
  ['Firmen al cierre', 'Revísenla cada semana y fírmenla los dos al terminar el mes. Es más fácil aclarar un martes que todo un mes.'],
];

export const RECORD_FAQ: TFaqItem[] = [
  { question: '¿La hoja calcula las horas extra?', answer: 'No: suma las horas de cada día y el total del mes. Para saber cuántas son dobles y cuántas triples, usa la calculadora de horas extra con las horas de cada semana.' },
  { question: '¿Y si hay más de una pausa en el día?', answer: 'La hoja tiene una pausa por día. Anota ahí la duración total, por ejemplo de 13:00 a 13:45 si sumaron 45 minutos. La regla es la misma: si en total son una hora o menos, cuentan como trabajadas.' },
  { question: '¿Y si el turno pasa de la medianoche?', answer: 'Escríbelo en el día en que empezó. La hoja entiende que la salida es del día siguiente.' },
  { question: '¿Me sirve si ya me toca el registro electrónico?', answer: 'No lo sustituye. Sirve para documentar mientras llega tu fecha, o si tu empresa está exenta.' },
];
