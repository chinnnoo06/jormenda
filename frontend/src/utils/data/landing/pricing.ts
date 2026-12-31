import type { TPlanId } from '@/types/landing/pricing';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';

/**
 * PRECIOS DE LA LANDING: el único archivo que se edita para cambiarlos.
 * Las tarjetas, la calculadora, el inicio, la oferta de fundador, los formularios y las preguntas los toman de aquí.
 * Son pesos mexicanos al mes, sin IVA. Los cálculos y los textos derivados están en `utils/landing/pricing.ts`.
 */

/** Primer tramo: cuota fija hasta `upTo` personas. */
export const BASE = { upTo: 10, price: 299 };

/** Tramos siguientes: `each` es lo que cuesta cada persona hasta `upTo`. Cada uno empieza donde acaba el anterior. */
const STEPS = [
  { upTo: 50, each: 27 },
  { upTo: 250, each: 23 },
  { upTo: 500, each: 20 },
];

/** Meses que se pagan en el plan anual; el resto del año es gratis. */
export const MONTHS_PAID = 10;

export const IVA = 0.16;

export const TRIAL = { days: 15, readOnlyDays: 30 };

/** `discount` y `growth` son proporciones: 0.2 es 20%. */
export const FOUNDER = { discount: 0.2, spots: 10, until: '30 de abril de 2027', lockMonths: 24, growth: 0.2, growthMax: 50, growthMonths: 12 };

/** Paquetes, del más chico al más grande. `upTo` debe coincidir con el final de un tramo. */
const PACKAGES: { id: TPlanId; name: string; upTo: number; bars: number }[] = [
  { id: 'equipo', name: 'Equipo', upTo: BASE.upTo, bars: 1 },
  { id: 'empresa', name: 'Empresa', upTo: STEPS[1].upTo, bars: 3 },
  { id: 'corporativo', name: 'Corporativo', upTo: STEPS[STEPS.length - 1].upTo, bars: 6 },
];

// --- De aquí para abajo todo se calcula: no se edita al cambiar un precio. ---

/** Tramos con su inicio y su final. */
export const TIERS = STEPS.map(({ upTo, each }, i) => ({ from: (i ? STEPS[i - 1].upTo : BASE.upTo) + 1, to: upTo, each }));

/** Más de estas personas se cotiza. */
export const MAX_LISTED = STEPS[STEPS.length - 1].upTo;

/** Paquetes con su tamaño. `priceAt` son las personas con las que se calcula el precio que enseña la tarjeta. */
export const PLANS = PACKAGES.map((p, i) => {
  const from = i ? PACKAGES[i - 1].upTo + 1 : 1;
  return { ...p, from, priceAt: i ? from : p.upTo, size: i ? `De ${from} a ${p.upTo} personas` : `Hasta ${p.upTo} personas` };
});

export const TRIAL_CTA = `Probar ${TRIAL.days} días gratis`;

/** A dónde lleva «Probar»: por ahora, WhatsApp; con el registro público, la página de registro del panel. */
export const QUOTE_HREF = `${CONTACT_WHATSAPP.url}?text=${encodeURIComponent('Hola, quiero una cotización de Jormenda.')}`;

export const TRIAL_HREF = `${CONTACT_WHATSAPP.url}?text=${encodeURIComponent(`Hola, quiero probar Jormenda ${TRIAL.days} días gratis.`)}`;
