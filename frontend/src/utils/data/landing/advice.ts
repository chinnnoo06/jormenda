import type { TArtCard, TFaqItem } from '@/types/landing/sections';
import { MAX_LISTED, TRIAL } from '@/utils/data/landing/pricing';

export const ADVICE_STEPS = [
  ['Nos cuentas', 'Cuántas personas son, tu giro y cómo registras hoy la jornada.'],
  ['Revisamos tu caso', 'Vemos desde cuándo te toca, qué necesitas y cuánto pagarías.'],
  ['Te respondemos', 'Con una propuesta para tu empresa. Tú decides si empiezas la prueba.'],
];

export const ADVICE_CARDS: TArtCard[] = [
  { art: 'week', title: 'Tus turnos', text: 'Cómo registrar turnos partidos, nocturnos o en varias sedes.' },
  { art: 'team', title: 'Tu arranque', text: 'Cómo dar de alta a tu gente y explicarle el registro.' },
  { art: 'report', title: 'Tu precio', text: `Una cotización si son más de ${MAX_LISTED} personas o varios centros de trabajo.` },
];

export const ADVICE_FAQ: TFaqItem[] = [
  { question: '¿La asesoría tiene costo?', answer: 'No. Tampoco te compromete a nada.' },
  { question: '¿Sustituye a mi abogado o contador?', answer: 'No. Te orientamos sobre el registro de jornada y sobre Jormenda. Las decisiones legales y fiscales van con tu asesor.' },
  { question: '¿Puedo probar antes de hablar con ustedes?', answer: `Sí. La prueba dura ${TRIAL.days} días, incluye todas las funciones y no pide tarjeta.` },
];
