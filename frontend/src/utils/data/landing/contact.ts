import { HiOutlineCalculator, HiOutlinePlayCircle, HiOutlineQuestionMarkCircle, HiOutlineRocketLaunch } from 'react-icons/hi2';
import type { TFaqItem } from '@/types/landing/sections';
import { TRIAL_HREF } from '@/utils/data/landing/pricing';

export const CONTACT_REASONS = ['Quiero probar Jormenda', 'Quiero una cotización', 'Tengo dudas de la ley', 'Ya uso Jormenda', 'Soy trabajador'] as const;

/** Los cortes de los tramos de precio, que casi coinciden con los del calendario de la STPS. */
export const CONTACT_SIZES = ['1 a 10', '11 a 50', '51 a 250', '251 a 500', 'Más de 500'] as const;

export const CONTACT_GREETING = 'Hola, quiero información sobre Jormenda.';

export const CONTACT_SHORTCUTS = [
  { href: TRIAL_HREF, icon: HiOutlineRocketLaunch, title: 'Probar gratis', text: 'Te registras en minutos y usas todo, sin tarjeta.' },
  { href: '/demo', icon: HiOutlinePlayCircle, title: 'Ver la demo', text: 'Mira en un video corto cómo se usa Jormenda.' },
  { href: '/precios#calculadora', icon: HiOutlineCalculator, title: 'Calcular tu precio', text: 'Cuántos lugares necesitas y cuánto pagas al mes.' },
  { href: '/preguntas', icon: HiOutlineQuestionMarkCircle, title: 'Preguntas frecuentes', text: 'Lo que más nos preguntan del producto y de la ley.' },
];

export const CONTACT_FAQ: TFaqItem[] = [
  { question: 'Soy trabajador, ¿a quién le pido ayuda?', answer: 'A tu patrón: él da de alta tu cuenta y te genera un enlace nuevo si olvidas tu contraseña. Si tienes una duda de la app, también puedes escribirnos.' },
  { question: 'Ya uso Jormenda, ¿dónde pido soporte?', answer: 'Por WhatsApp o por correo, con el nombre de tu empresa. También lo encuentras en el menú de tu cuenta, en «Ayuda».' },
  { question: '¿Me van a llamar?', answer: 'No. Te contestamos por el mismo medio en el que nos escribiste.' },
  { question: '¿Cuándo contestan?', answer: 'De lunes a viernes, de 9:00 a 18:00 h, hora del centro de México.' },
];
