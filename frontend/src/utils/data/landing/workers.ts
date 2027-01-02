import type { TFaqItem, TTabbedItem } from '@/types/landing/sections';

export const WORKERS_DAY: TTabbedItem[] = [
  { image: 'celular-sonrisa', alt: 'Mujer sonriendo mientras usa su celular en la mesa de trabajo', notice: ['Entrada registrada', 'Hoy, 7:58'], title: 'Llegas', text: 'Abres Jormenda en tu celular y tocas un botón. Entras con el usuario que te dio tu patrón.' },
  { image: 'cafe', alt: 'Manos preparando un café', notice: ['Descanso iniciado', 'Hoy, 13:00'], title: 'Descansas', text: 'Marcas cuándo empieza y cuándo termina tu descanso. Si en el día suma una hora o menos, cuenta como tiempo trabajado.' },
  { image: 'celular-mayor', alt: 'Hombre mayor con lentes revisando su celular en casa', notice: ['Salida registrada', 'Semana: 38:30 h'], title: 'Terminas', text: 'Registras tu salida y ves cuántas horas llevas en la semana.' },
];

export const WORKERS_FAQ: TFaqItem[] = [
  { question: '¿Necesito correo electrónico?', answer: 'No. Tu patrón te da un usuario y te manda un enlace para que definas tu contraseña.' },
  { question: '¿Tengo que instalar algo?', answer: 'No. Se abre en el navegador y, si quieres, lo agregas a la pantalla de inicio.' },
  { question: '¿Qué hago si olvidé registrar?', answer: 'Desde tu historial pides la marca que falta, con el motivo, dentro de los 15 días siguientes. Tu patrón la aprueba o la rechaza.' },
  { question: '¿Mi patrón puede cambiar mis horas sin que yo sepa?', answer: 'No. Cada corrección te llega para que la aceptes o la impugnes, y la hora original se conserva.' },
  { question: '¿Tengo que firmar algo?', answer: 'Tu patrón te puede pedir firmar un acuerdo sobre cómo se registra tu jornada. En la app solo aceptas el aviso de privacidad al activar tu cuenta.' },
  { question: '¿Veo mi salario en la app?', answer: 'No. Ves tus horas: ordinarias, extra y descansos. El pago lo calcula tu patrón.' },
  { question: '¿Cuánto me deben pagar por una hora extra?', answer: 'El doble, hasta el tope semanal de la ley, y el triple después. En la página de horas extra está explicado por año.' },
  { question: '¿Y si olvido mi contraseña?', answer: 'Pídele a tu patrón un enlace nuevo para definir otra.' },
];
