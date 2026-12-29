import type { TArtCard, TFaqItem, TTrialStep } from '@/types/landing/sections';
import { TRIAL } from '@/utils/data/landing/pricing';

export const TRIAL_POINTS = ['Sin tarjeta', 'Todas las funciones', 'Cancelas sin dar explicaciones'];

export const TRIAL_STEPS: TTrialStep[] = [
  { when: 'Día 1', title: 'Das de alta a tu equipo', text: 'Con nombre y usuario. Cada quien acepta cómo se registra su jornada.' },
  { when: 'Primera semana', title: 'Tu gente registra', text: 'Entradas, pausas y salidas llegan solas. Tú solo revisas.' },
  { when: `Día ${TRIAL.days}`, title: 'Decides con una quincena real', text: 'Ya viste horas extra, correcciones y un reporte de tu propia empresa.' },
  { when: `${TRIAL.readOnlyDays} días más`, title: 'Tus registros no se pierden', text: 'Si no sigues, los consultas y los exportas durante ese tiempo.' },
];

export const TRIAL_INCLUDES: TArtCard[] = [
  { art: 'clock', title: 'Registro desde el celular', text: 'Se abre en el navegador. No compras aparatos ni instalas nada.' },
  { art: 'correction', title: 'Correcciones con respuesta', text: 'Cada cambio lleva su motivo y lo que contestó el trabajador.' },
  { art: 'report', title: 'Reporte por persona', text: 'Horas, descansos y cambios en orden, listos para exportar.' },
];

/** Los datos que pide el alta son los obligatorios de `schemas/user/worker/worker.form.schemas.ts`. */
export const TRIAL_FAQ: TFaqItem[] = [
  { question: '¿Me van a cobrar al terminar?', answer: 'No. No pedimos tarjeta, así que no hay cobro automático. Tú decides si sigues.' },
  {
    question: '¿Cómo sigo después de la prueba?',
    answer: 'Desde tu cuenta eliges pago anual o mensual, con tarjeta o transferencia SPEI. Tu equipo y tus registros se quedan como están.',
  },
  { question: '¿Tengo que instalar algo?', answer: 'No. Tú y tu gente entran desde el navegador.' },
  {
    question: '¿Qué necesito para empezar?',
    answer: 'De cada persona que va a registrar su jornada: nombre completo, CURP, puesto, fecha de nacimiento, fecha de alta y día de descanso. También le asignas el usuario con el que va a entrar.',
  },
  { question: '¿Qué pasa con mis registros si no sigo?', answer: `Tienes ${TRIAL.readOnlyDays} días para consultarlos y exportarlos.` },
];

export const TRIAL_EMAIL = {
  text: `Te mandamos el enlace para activar tu prueba. Los ${TRIAL.days} días empiezan cuando lo abras.`,
  subject: `Activa tu prueba de ${TRIAL.days} días`,
  body: 'Con este botón confirmas tu correo y entras a tu cuenta. No pedimos tarjeta.',
};
