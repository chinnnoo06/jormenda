import type { TFaqItem, TMarkItem } from '@/types/landing/sections';
import { TRIPLE_MAX, WEEK } from '@/utils/data/landing/law';

export const OVERTIME_PAY: TMarkItem[] = [
  { mark: '×2', title: 'Horas dobles', text: `Las que pasan del límite del día o del tope de la semana, hasta ${WEEK[1].extra} en 2027. El tope de dobles sube cada año hasta ${WEEK[4].extra} en 2030.` },
  { mark: '×3', title: 'Horas triples', text: `Las que pasan del tope de dobles. La ley permite hasta ${TRIPLE_MAX} a la semana.` },
  { mark: '12 h', title: 'Máximo en un día', text: 'Jornada y horas extra juntas no pueden pasar de 12 horas diarias.' },
  { mark: '4 días', title: 'Con horas extra', text: 'Hasta cuatro días a la semana, con un máximo de cuatro horas extra en cada uno.' },
];

export const OVERTIME_ROWS: [string, string][] = [
  ['Trabajar en domingo', 'Prima de al menos 25 % sobre el salario de un día ordinario.'],
  ['Trabajar en un día festivo', 'Salario doble por el servicio, además del salario de ese día de descanso.'],
  ['Trabajar en su día de descanso', 'Salario doble por el servicio, además del salario que ya le toca por descansar.'],
];

export const OVERTIME_FAQ: TFaqItem[] = [
  { question: '¿Puedo bajar el sueldo porque la semana es más corta?', answer: 'No. La reforma dice que reducir la jornada no puede disminuir sueldos, salarios ni prestaciones.' },
  { question: '¿Cuántos días a la semana puede haber horas extra?', answer: 'Hasta cuatro días, con un máximo de cuatro horas extra por día (artículo 66).' },
  { question: '¿Una hora de más en un día ya es extra?', answer: 'Sí. Lo que pasa del límite del día (8 h en jornada diurna) es extra, aunque la semana no llegue al tope.' },
  { question: '¿El trabajador está obligado a quedarse?', answer: 'La ley dice que no está obligado a trabajar más tiempo del permitido.' },
  { question: '¿Las micro empresas también pagan horas extra?', answer: 'Sí. Quedan fuera del registro electrónico obligatorio, pero los límites de jornada y el pago de horas extra aplican igual.' },
  { question: '¿Jormenda calcula la nómina?', answer: 'No. Lleva las horas ordinarias y extra de cada persona. El pago lo calcula quien hace tu nómina.' },
];
