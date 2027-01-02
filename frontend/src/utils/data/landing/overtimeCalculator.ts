import type { TFaqItem } from '@/types/landing/sections';
import { TRIPLE_MAX, WEEK } from '@/utils/data/landing/law';

export const OVERTIME_CALC_STEPS: [string, string][] = [
  ['Primero el día', 'Lo que pasa de 8 horas en un día es extra (jornada diurna; la nocturna es de 7 y la mixta de 7 y media).'],
  ['Luego la semana', 'Cuando las ordinarias llenan el tope semanal del año, lo que sigue es extra aunque ese día no pase de 8. Una hora nunca se cuenta dos veces.'],
  ['Dobles y después triples', 'Las primeras horas extra de la semana se pagan dobles hasta el tope del año; las que siguen, triples.'],
  ['El valor de la hora', 'El salario diario entre 8. Una hora doble vale dos de esas y una triple, tres.'],
];

export const OVERTIME_CALC_LIMITS: [string, string][] = WEEK.map((w) => [
  `${w.year}${w.year === WEEK[WEEK.length - 1].year ? ' en adelante' : ''}`,
  `Tope de ${w.hours} h ordinarias por semana, ${w.extra} h extra dobles y hasta ${TRIPLE_MAX} triples.`,
]);

export const OVERTIME_CALC_FAQ: TFaqItem[] = [
  { question: '¿Y si la jornada es nocturna o mixta?', answer: 'El límite del día baja a 7 horas (nocturna) o 7 y media (mixta): las extra empiezan antes y cada hora vale más, porque el salario diario se divide entre menos horas. Jormenda decide el tipo de cada día con las horas reales trabajadas.' },
  { question: '¿Cuántas horas extra se pueden trabajar?', answer: 'Hasta 4 al día, en máximo 4 días de la semana, y nunca más de 12 horas en total en un día. A la semana, las dobles del año más 4 triples. Pasarlas no quita la obligación de pagarlas.' },
  { question: '¿Y los menores de edad?', answer: 'Las horas extra están prohibidas para menores de 18 años. Si ocurren, todas se pagan triples desde la primera.' },
  { question: '¿Y si trabaja su día de descanso?', answer: 'Esas horas no son extra: se pagan aparte, con dos salarios diarios adicionales, y si es domingo, también la prima dominical. Por eso esta calculadora pide dejarlo en 0.' },
  { question: '¿Los descansos cuentan como horas trabajadas?', answer: 'Si los descansos de una jornada suman una hora o menos, cuentan como trabajados y se pagan; si suman más, no. Escribe las horas de cada día ya con esa regla.' },
  { question: '¿Jormenda hace esta cuenta sola?', answer: 'Sí. Con las marcas de cada día calcula las ordinarias, las dobles y las triples por semana y avisa antes de llegar a cada tope. Si capturas el salario, también estima el pago.' },
];
