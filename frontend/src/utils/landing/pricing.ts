import type { TBilling, TOrder } from '@/types/landing/pricing';
import { BASE, FOUNDER, MAX_LISTED, MONTHS_PAID, PLANS, TIERS } from '@/utils/data/landing/pricing';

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

export const persons = (n: number) => (n === 1 ? '1 persona' : `${n.toLocaleString('en-US')} personas`);

export const percent = (share: number) => `${Math.round(share * 100)}%`;

export const clampPeople = (raw: string | number | null | undefined) => Math.min(9999, Math.max(1, Math.floor(Number(raw)) || 1));

/** Paquete que le toca a un equipo. */
export const planFor = (people: number) => PLANS.find((p) => people <= p.upTo) ?? PLANS[PLANS.length - 1];

/** Meses sin costo del plan anual, en texto. */
export const FREE_MONTHS = `${12 - MONTHS_PAID} ${12 - MONTHS_PAID === 1 ? 'mes' : 'meses'} gratis`;

/** Tramos en una frase: «$X por cada persona de la A a la B, $Y de la C a la D y…». */
export function tiersText(tiers = TIERS) {
  const parts = tiers.map((t, i) => `${pesos(t.each)}${i ? '' : ' por cada persona'} de la ${t.from} a la ${t.to}`);
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} y ${parts[parts.length - 1]}` : parts[0];
}

/** Tamaño y forma de pago que pasan al formulario de la prueba. */
export function orderQuery({ people, billing, founder }: Partial<TOrder>) {
  const query = new URLSearchParams();
  if (people) query.set('personas', String(people));
  if (billing) query.set('pago', billing);
  if (founder) query.set('fundador', '1');
  return `?${query}`;
}
