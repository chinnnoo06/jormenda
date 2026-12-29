import type { TPlanId } from '@/types/landing/pricing';

/**
 * Precios mensuales en MXN, sin IVA. Única fuente: tarjetas, calculadora y pago leen de aquí.
 * Cada tramo se cobra solo a las personas que caen en él; el primero es una cuota fija.
 */
export const BASE = { upTo: 10, price: 299 };

export const TIERS = [
  { from: 11, to: 50, each: 27 },
  { from: 51, to: 250, each: 23 },
  { from: 251, to: 500, each: 20 },
];

export const MAX_LISTED = 500;

export const MONTHS_PAID = 10;

export const TRIAL = { days: 15, readOnlyDays: 30 };

export const FOUNDER = { discount: 0.2, spots: 10, until: '30 de abril de 2027', lockMonths: 24, growth: 0.2, growthMax: 50, growthMonths: 12 };

export const PLAN_NAMES: Record<TPlanId, string> = { equipo: 'Equipo', empresa: 'Empresa', corporativo: 'Corporativo' };

export const PLAN_CARDS: { id: TPlanId; size: string; from: number; bars: number }[] = [
  { id: 'equipo', size: `Hasta ${BASE.upTo} personas`, from: BASE.upTo, bars: 1 },
  { id: 'empresa', size: 'De 11 a 250 personas', from: 11, bars: 3 },
  { id: 'corporativo', size: `De 251 a ${MAX_LISTED} personas`, from: 251, bars: 6 },
];
