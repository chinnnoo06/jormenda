import type { TArtCard, TFaqItem } from '@/types/landing/sections';
import type { TPlanId } from '@/types/landing/pricing';
import { BASE, FOUNDER, MAX_LISTED, MONTHS_PAID, TIERS, TRIAL } from '@/utils/data/landing/pricing';
import { FREE_MONTHS, percent, pesos, tiersText } from '@/utils/landing/pricing';

const LAST_TIER = TIERS[TIERS.length - 1];

/** Texto de cada tarjeta con pago mensual y lo que incluye. */
export const PLAN_COPY: Record<TPlanId, { detail: string; points: string[] }> = {
  equipo: { detail: `Precio fijo, sean 2 o ${BASE.upTo}.`, points: ['Todas las funciones', 'Registro desde el celular', 'Ayuda por WhatsApp'] },
  empresa: { detail: `${tiersText(TIERS.slice(0, -1))}.`, points: ['Todas las funciones', 'Creces sin cambiar de paquete', 'Ayuda por WhatsApp'] },
  corporativo: { detail: `${pesos(LAST_TIER.each)} por cada persona desde la ${LAST_TIER.from}.`, points: ['Todas las funciones', 'El precio más bajo por persona adicional', 'Ayuda por WhatsApp'] },
};

export const CUSTOM_POINTS = ['Todas las funciones', 'Acompañamiento para arrancar'];

/** Paradas del deslizador: finas en equipos chicos, amplias en los grandes. La última es «más del máximo». */
export const PEOPLE_STOPS = [...[5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 125, 150, 175, 200, 225, 250, 300, 350, 400, 450, 500, 600, 700, 800, 900].filter((n) => n < MAX_LISTED), MAX_LISTED, MAX_LISTED + 100];

export const PEOPLE_START = 25;

/** Personas del ejemplo de la oferta de fundador. */
export const FOUNDER_EXAMPLE = 310;

const GROWTH_EXAMPLE = 50;

export const FOUNDER_PERKS = [
  { title: `${percent(FOUNDER.discount)} de descuento`, text: `Tu precio queda congelado durante ${FOUNDER.lockMonths} meses.` },
  {
    title: 'Creces sin costo',
    text: `Hasta ${percent(FOUNDER.growth)} más personas de las que contrataste, con un máximo de ${FOUNDER.growthMax}, durante ${FOUNDER.growthMonths} meses. Si contratas ${GROWTH_EXAMPLE}, llegas a ${GROWTH_EXAMPLE + Math.min(FOUNDER.growthMax, Math.floor(GROWTH_EXAMPLE * FOUNDER.growth))} y pagas lo mismo.`,
  },
  { title: 'Arranque incluido', text: 'Hacemos la carga inicial de tu equipo y la capacitación.' },
  { title: 'Atención directa', text: 'Hablas con quienes hacemos Jormenda.' },
];

const FOUNDER_ANNUAL = `en pago anual, el fundador paga 12 meses con ${percent(FOUNDER.discount)} de descuento.`;

export const FOUNDER_NOTE = `El ${percent(FOUNDER.discount)} no se suma a los ${FREE_MONTHS}: ${FOUNDER_ANNUAL}`;

export const PRICING_INCLUDES: TArtCard[] = [
  { art: 'folder', title: 'Todas las funciones', text: 'Registro, correcciones, bitácora y reportes. No hay funciones reservadas para el plan caro.' },
  { art: 'clock', title: 'Sin comprar equipo', text: 'Tu gente usa su celular. No pagas checadores ni instalación.' },
  { art: 'week', title: 'Sin saltos de precio', text: 'Si contratas a alguien más, pagas solo por esa persona. Las que ya tenías siguen costando lo mismo.' },
];

export const PRICING_FAQ: TFaqItem[] = [
  { question: '¿Qué es una persona activa?', answer: 'Alguien de tu equipo que registra su jornada en Jormenda.' },
  {
    question: '¿Qué pasa si mi equipo crece?',
    answer: `Con pago mensual, hasta ${BASE.upTo} personas pagas ${pesos(BASE.price)}. Después se suman ${tiersText()}, más IVA.`,
  },
  { question: '¿Los precios incluyen IVA?', answer: 'No. Se muestran sin IVA; la calculadora te da también el total con IVA.' },
  {
    question: '¿Cómo funciona la prueba gratis?',
    answer: `Son ${TRIAL.days} días con todas las funciones y sin tarjeta. Al terminar, tienes ${TRIAL.readOnlyDays} días para consultar y exportar tus registros.`,
  },
  {
    question: '¿Cómo se paga?',
    answer: `Primero pruebas ${TRIAL.days} días. Si sigues, eliges desde tu cuenta un pago anual o mes a mes, con tarjeta o transferencia SPEI. En anual pagas ${MONTHS_PAID} meses y usas 12.`,
  },
  { question: `¿El precio de fundador se suma a los ${FREE_MONTHS}?`, answer: `No. E${FOUNDER_ANNUAL.slice(1)}` },
  { question: '¿El trabajador paga algo?', answer: 'No. La suscripción la contrata la empresa.' },
  { question: '¿Cuándo puedo empezar?', answer: 'Lanzamos en enero de 2027. Si nos escribes antes, te contamos cómo va y qué necesitas tener listo.' },
];
