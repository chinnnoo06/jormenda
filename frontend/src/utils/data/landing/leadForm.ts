import type { TFormRules, TLeadFormKind } from '@/types/landing/forms';
import { TRIAL } from '@/utils/data/landing/pricing';
import { isEmail } from '@/utils/landing/forms';

export const LEAD_KINDS: Record<TLeadFormKind, { title: string; text: string; button: string; next: string }> = {
  demo: { title: 'Ver la demo', text: 'Déjanos tus datos y la ves enseguida.', button: 'Ver la demo', next: '/demo/video' },
  prueba: { title: 'Crea tu cuenta de prueba', text: `${TRIAL.days} días con todas las funciones. No pedimos tarjeta.`, button: 'Empezar mi prueba', next: '/empezar/gracias' },
  asesoria: { title: 'Pide tu asesoría', text: 'Déjanos tus datos y nosotros te contactamos.', button: 'Pedir asesoría', next: '/asesoria/gracias' },
};

export const LEAD_RULES: TFormRules = {
  nombre: (v) => !v && 'Escribe tu nombre.',
  apellidos: (v) => !v && 'Escribe tus apellidos.',
  correo: (v) => !isEmail(v) && 'Escribe un correo válido, como nombre@empresa.com.',
  telefono: (v) => v.replace(/\D/g, '').replace(/^52(?=\d{10}$)/, '').length !== 10 && 'Escribe los 10 dígitos de tu teléfono.',
  empresa: (v) => !v && 'Escribe el nombre de la empresa.',
  cargo: (v) => !v && 'Elige tu puesto.',
  giro: (v) => !v && 'Elige el giro.',
  personas: (v) => !(/^\d+$/.test(v) && Number(v) > 0) && 'Escribe cuántas personas son.',
  acepto: (v) => !v && 'Acepta los términos y el aviso de privacidad para continuar.',
};

export const LEAD_ROLES = ['Dueño o dirección', 'Recursos humanos', 'Administración o contabilidad', 'Operaciones', 'Otro'];

export const LEAD_SECTORS = ['Transporte y logística', 'Construcción', 'Restaurante o cafetería', 'Comercio', 'Oficina o servicios', 'Taller o industria', 'Trabajo del hogar', 'Otro'];

/** `?motivo=` elige la opción con la que llega la persona. */
export const LEAD_TOPICS: Record<string, string> = { asesoria: 'Asesoría para mi empresa', cotizacion: 'Una cotización', llamada: 'Agendar una llamada' };
