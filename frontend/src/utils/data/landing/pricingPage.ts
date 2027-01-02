import type { TPricingCatalog } from '@/schemas/catalog/catalog.response.schemas';
import type { TArtCard, TFaqItem } from '@/types/landing/sections';
import { pesosFromCents } from '@/utils/landing/pricing';

type TFounder = TPricingCatalog['founder'];

// Ejemplo de los lugares extra de fundadora.
const GROWTH_EXAMPLE = 50;

export const getFounderPerks = (founder: TFounder) => {
  const extra = Math.min(founder.growthMax, Math.floor((GROWTH_EXAMPLE * founder.growthPercent) / 100));

  return [
    { title: `${founder.discountPercent} % de descuento`, text: `En cada mes que cae dentro de los primeros ${founder.months} desde que empieza tu primer periodo pagado.` },
    {
      title: `${founder.growthPercent} % más lugares`,
      text: `Hasta ${founder.growthMax} lugares extra sin costo durante ${founder.growthMonths} meses. Si contratas ${GROWTH_EXAMPLE}, usas ${GROWTH_EXAMPLE + extra}.`,
    },
    { title: 'No se suma al anual', text: `Cada mes con descuento cuesta el mensual con ${founder.discountPercent} % menos, en lugar de los meses gratis del anual.` },
  ];
};

export const PRICING_INCLUDES: TArtCard[] = [
  {
    art: 'folder',
    title: 'Todas las funciones',
    text: 'Registro, correcciones, bitácora y reportes en cualquier tramo, sin funciones reservadas. Y ayuda por WhatsApp directo con quienes hacemos Jormenda.',
  },
  { art: 'clock', title: 'Sin comprar equipo', text: 'Tu gente usa su celular. No pagas checadores ni instalación.' },
  { art: 'week', title: 'Sin saltos de precio', text: 'Si das de alta a alguien más, pagas solo su lugar. Los que ya tenías cuestan lo mismo.' },
];

// «Los primeros 10 lugares cuestan $299 en total; del 11 al 50, $27 cada uno…».
const tiersText = (tiers: TPricingCatalog['tiers']) =>
  tiers
    .map((tier) =>
      tier.baseCents !== null
        ? `los primeros ${tier.maxWorkers} lugares cuestan ${pesosFromCents(tier.baseCents)} en total`
        : `del ${tier.minWorkers} al ${tier.maxWorkers}, ${pesosFromCents(tier.perWorkerCents ?? 0)} cada uno`,
    )
    .join('; ');

export const getPricingFaq = (pricing?: TPricingCatalog): TFaqItem[] => {
  const lastTier = pricing?.tiers.at(-1);

  return [
    {
      question: '¿Qué es un lugar?',
      answer: 'Un trabajador activo a la vez. Si das de baja a alguien, su lugar queda libre para otra persona: los dados de baja no cuentan.',
    },
    {
      question: '¿Cómo se calcula el precio?',
      answer: pricing
        ? `Por tramos: ${tiersText(pricing.tiers)}. Cada lugar paga el precio de su tramo.`
        : 'Por tramos: los primeros lugares tienen un precio fijo y cada lugar de más paga el precio de su tramo.',
    },
    {
      question: '¿Los precios incluyen IVA?',
      answer: pricing
        ? `No. Se muestran sin IVA y al cobrar se suma el ${pricing.vatPercent} %. La calculadora te da el total.`
        : 'No. Se muestran sin IVA y se suma al cobrar. La calculadora te da el total.',
    },
    {
      question: '¿Cómo funciona la prueba gratis?',
      answer: pricing
        ? `Son ${pricing.trial.days} días con todas las funciones y hasta ${pricing.trial.workerLimit} trabajadores, sin tarjeta. Si al terminar no contratas, tienes ${pricing.trial.readOnlyDays} días para consultar y exportar tus registros; después la cuenta se bloquea, pero tus datos no se borran.`
        : 'Tienes unos días con todas las funciones, sin tarjeta. Si al terminar no contratas, todavía puedes consultar y exportar tus registros; tus datos no se borran.',
    },
    {
      question: '¿Cómo se paga?',
      answer: 'Primero activas tu cuenta con tus datos fiscales y la validamos. Luego, en «Mi plan», cotizas tus lugares y nos escribes por WhatsApp; pagas por transferencia y registramos tu pago.',
    },
    {
      question: '¿Mensual o anual?',
      answer: pricing
        ? `Mensual, de 1 a 36 meses. Anual, de 12, 24 o 36 meses, y pagas ${pricing.annualMonthsPaid} de cada 12.`
        : 'Mensual, de 1 a 36 meses. Anual, de 12, 24 o 36 meses, con meses sin costo.',
    },
    {
      question: '¿Y si necesito más lugares a mitad del periodo?',
      answer: 'Los amplías cuando quieras y pagas solo la diferencia por los meses que faltan. Lo que ya pagaste no se vuelve a cobrar.',
    },
    {
      question: '¿Puedo bajar de lugares?',
      answer: 'Sí, al renovar. Nunca por debajo de tus trabajadores activos: primero das de baja a los que sobran.',
    },
    {
      question: '¿Tengo varias sucursales: es una cuenta o varias?',
      answer:
        'Una cuenta tiene una zona horaria, una semana laboral y sus lugares. Puedes llevar varias sucursales en la misma cuenta si comparten zona horaria, aunque los reportes no las separan. Si tienes sucursales en otra zona horaria, conviene una cuenta para cada una, con un correo distinto.',
    },
    {
      question: `¿Y si tengo más de ${lastTier?.maxWorkers ?? 500} trabajadores?`,
      answer: 'Escríbenos por WhatsApp y acordamos el precio.',
    },
    { question: '¿El trabajador paga algo?', answer: 'No. La suscripción la contrata la empresa.' },
  ];
};
