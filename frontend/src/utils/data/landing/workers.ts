import type { TArtCard, TFaqItem } from '@/types/landing/sections';

export const WORKERS_CARDS: TArtCard[] = [
  { art: 'clock', title: 'Llegas', text: 'Abres Jormenda en tu celular y tocas un botón. Entras con el usuario que te dio tu patrón.' },
  { art: 'day', title: 'Descansas', text: 'Marcas tu pausa y tu regreso. El descanso no se confunde con el trabajo.' },
  { art: 'hours', title: 'Terminas', text: 'Registras tu salida y ves cuántas horas llevas en la semana.' },
];

export const WORKERS_FAQ: TFaqItem[] = [
  { question: '¿Necesito correo electrónico?', answer: 'No. Entras con el usuario que te dio tu patrón.' },
  { question: '¿Tengo que instalar algo?', answer: 'No. Se abre en el navegador y, si quieres, lo agregas a la pantalla de inicio.' },
  { question: '¿Qué hago si olvidé registrar?', answer: 'Avísale a tu patrón. Él agrega la hora con el motivo y tú confirmas si es correcta.' },
  { question: '¿Mi patrón puede cambiar mis horas sin que yo sepa?', answer: 'Cada corrección te llega para que la aceptes o la impugnes, y la hora original se conserva.' },
  { question: '¿Cuánto me deben pagar por una hora extra?', answer: 'El doble, hasta el tope semanal de la ley, y el triple después. En la página de horas extra está explicado por año.' },
];
