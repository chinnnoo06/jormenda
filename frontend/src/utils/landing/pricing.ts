import type { TBilling } from '@/types/landing/pricing';
import { BASE, FOUNDER, MAX_LISTED, MONTHS_PAID, TIERS } from '@/utils/data/landing/pricing';

/** Renglones del cálculo mensual, o null cuando se cotiza. */
export function breakdown(people: number) {
  if (people > MAX_LISTED) return null;
  const lines = [{ label: `Hasta ${BASE.upTo} personas`, detail: 'cuota fija', amount: BASE.price }];
  for (const t of TIERS) {
    const n = Math.min(people, t.to) - t.from + 1;
    if (n > 0) lines.push({ label: `Personas ${t.from} a ${Math.min(people, t.to)}`, detail: `${n} × $${t.each}`, amount: n * t.each });
  }
  return lines;
}

/** Precio mensual de lista, sin IVA. */
export const monthly = (people: number) => breakdown(people)?.reduce((s, l) => s + l.amount, 0) ?? null;

/**
 * Lo que se paga en cada cobro, sin IVA. El descuento de fundador no se suma a los meses gratis:
 * en anual paga 12 meses con 20 % menos.
 */
export function charge(people: number, billing: TBilling, founder = false) {
  const m = monthly(people);
  if (m === null) return null;
  if (founder) return Math.round(m * (1 - FOUNDER.discount) * (billing === 'anual' ? 12 : 1));
  return billing === 'anual' ? m * MONTHS_PAID : m;
}

/** Lo que sale por mes: en anual, el pago del año entre 12. */
export const perMonth = (people: number, billing: TBilling) => Math.round((charge(people, billing) ?? 0) / (billing === 'anual' ? 12 : 1));

export const pesos = (n: number) => `$${n.toLocaleString('en-US')}`;
