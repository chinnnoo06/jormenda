import type { TArtCard, TFaqItem } from '@/types/landing/sections';

export const TRANSPORT_CARDS: TArtCard[] = [
  { art: 'clock', title: 'Registra donde empieza su día', text: 'En el patio, en la base o en la terminal del cliente. Entra con su usuario y toca un botón.' },
  { art: 'correction', title: 'Las esperas también cuentan', text: 'Una descarga que se alarga mueve la hora de salida. Se corrige con su motivo y el operador responde.' },
  { art: 'team', title: 'Todos en un panel', text: 'Operadores, almacén y oficina, aunque cada quien empiece a una hora y en un lugar distintos.' },
];

export const TRANSPORT_FAQ: TFaqItem[] = [
  { question: '¿Sustituye la bitácora de horas de servicio de la NOM-087?', answer: 'No. Son dos registros distintos: uno documenta la jornada laboral y el otro los tiempos de conducción y descanso. Hoy Jormenda lleva solo el de la jornada.' },
  { question: '¿Mi operador necesita una cuenta de correo?', answer: 'No. Entra con el usuario que le asignas.' },
  { question: '¿Tengo que comprar un aparato para cada unidad?', answer: 'No. El registro se hace desde el celular del trabajador.' },
  { question: '¿Es obligatorio para mis operadores?', answer: 'Las disposiciones de la STPS exceptúan el trabajo de autotransporte del registro electrónico obligatorio. Puedes llevarlo de forma voluntaria, y los límites de jornada y el pago de horas extra siguen vigentes. Para almacén y oficina, revisa tu caso con tu abogado.' },
];
