import type { TArtCard, TFaqItem } from '@/types/landing/sections';
import { TRIAL } from '@/utils/data/landing/pricing';

export const HOW_STEPS: TArtCard[] = [
  { title: 'Das de alta a tu equipo', text: 'Agregas a cada persona con su nombre y su usuario.', art: 'team' },
  { title: 'Cada quien activa su cuenta', text: 'Con el enlace que le mandas, define su contraseña.', art: 'phone' },
  { title: 'Registra su jornada', text: 'Entrada, descansos y salida desde su celular.', art: 'clock' },
  { title: 'Tú revisas y corriges', text: 'Cada ajuste lleva motivo y respuesta.', art: 'correction' },
  { title: 'Entregas el reporte', text: 'Ordenado y con tu empresa identificada.', art: 'report' },
];

export const HOW_FAQ: TFaqItem[] = [
  { question: '¿Qué necesito para empezar?', answer: 'De cada persona: nombre completo, usuario, CURP, puesto, fecha de nacimiento, fecha de alta y día de descanso. Tu gente usa el celular que ya tiene.' },
  { question: '¿Cuánto se tarda alguien en aprender?', answer: 'La pantalla muestra la hora y un botón. Explícaselo una vez y acompáñalo en su primer día.' },
  { question: '¿Y si alguien olvida marcar?', answer: 'Agregas la hora con su motivo. La persona recibe el cambio y lo acepta o lo impugna.' },
  { question: '¿Funciona sin internet?', answer: 'Hace falta conexión para registrar. Si alguien no pudo, se agrega después con una corrección y su motivo.' },
  { question: '¿Qué pasa cuando termina la prueba?', answer: `Tienes ${TRIAL.readOnlyDays} días para consultar y exportar tus registros. Si quieres seguir, activas tu cuenta y contratas los lugares que necesitas.` },
];
