import { TRIAL_CTA } from '@/utils/data/landing/pricing';

export const HERO = {
  eyebrow: 'Registro electrónico de jornada',
  title: 'La forma más simple de registrar la jornada de tu gente con',
  highlight: 'valor de prueba',
  description:
    'Entrada, descansos y salida desde el celular. Si una hora se corrige, queda escrito quién, cuándo y si el trabajador estuvo de acuerdo.',
  cta: TRIAL_CTA,
  demo: 'Ver demo',
};

export const QUOTE = [
  { text: 'Entradas marcadas, descansos anotados, salidas', image: 'sello' },
  {
    text: 'a su hora y correcciones que los dos aceptan. Jormenda guarda la jornada completa, para que ninguna semana termine en discusión con tu gente',
    image: 'estado',
  },
] as const;
