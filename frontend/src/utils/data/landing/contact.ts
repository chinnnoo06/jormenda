import { BASE, TIERS } from '@/utils/data/landing/pricing';

export const CONTACT_POINTS = ['Lanzamos en enero de 2027', 'Empezamos con empresas de transporte', 'No necesitas comprar equipo'];

/** Mismos tamaños que los tramos de precio; el último queda abierto. */
export const CONTACT_SIZES = [`Hasta ${BASE.upTo}`, ...TIERS.map((t, i) => (i < TIERS.length - 1 ? `${t.from} a ${t.to}` : `${t.from} o más`))];

export const CONTACT_SECTORS = ['Transporte', 'Oficina, taller o servicios', 'Restaurante o comercio', 'Construcción', 'Trabajo del hogar', 'Otro'];

/** Mensaje de WhatsApp: saludo y un renglón por dato (texto y nombre del campo). */
export const CONTACT_GREETING = 'Hola, quiero información sobre Jormenda.';

export const CONTACT_ROWS = [['Nombre', 'nombre'], ['Empresa', 'empresa'], ['Teléfono', 'telefono'], ['Personas', 'personas'], ['Giro', 'giro'], ['Hoy registramos así', 'mensaje']];
