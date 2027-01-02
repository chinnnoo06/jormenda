import type { TPricingTier } from '@/schemas/catalog/catalog.response.schemas';

// Precio mensual de lista, sin IVA, de un número de lugares con los tramos del catálogo (la misma suma del backend): el
// primer tramo es un precio base y los demás, un precio por lugar. Más lugares que el último tramo: se acuerda (null).
export const monthlyCents = (tiers: TPricingTier[], seats: number) => {
  const last = tiers.at(-1);
  if (!last || seats > last.maxWorkers) return null;
  return tiers.reduce((total, tier) => {
    if (tier.baseCents !== null) return seats >= tier.minWorkers ? total + tier.baseCents : total;
    return total + Math.max(Math.min(seats, tier.maxWorkers) - tier.minWorkers + 1, 0) * (tier.perWorkerCents ?? 0);
  }, 0);
};

export const pesos = (n: number) => `$${n.toLocaleString('en-US')}`;

/** Centavos del backend en pesos, sin «.00» cuando son cerrados (los precios de la landing); si no, con sus dos decimales. */
export const pesosFromCents = (cents: number) => {
  const digits = cents % 100 === 0 ? 0 : 2;
  return `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
};
