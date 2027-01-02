import type { TPricingQuote } from '@/schemas/catalog/catalog.response.schemas';
import { cn } from '@/utils/cn';
import { pesosFromCents } from '@/utils/landing/pricing';

type TPricingTierBreakdownProps = {
  quote: TPricingQuote;
  refreshing: boolean;
};

const tierLabel = ({ minWorkers, maxWorkers, seats, baseCents, perWorkerCents }: TPricingQuote['tiers'][number]) =>
  baseCents !== null && perWorkerCents === null
    ? `Hasta ${maxWorkers} lugares (cuota fija)`
    : `Del ${minWorkers} al ${maxWorkers}: ${seats} × ${pesosFromCents(perWorkerCents ?? 0)}`;

// El desglose mensual de la cotización, tramo por tramo, tal como lo calculó el backend.
export const PricingTierBreakdown = ({ quote, refreshing }: TPricingTierBreakdownProps) => (
  <dl className={cn('flex flex-col border-t border-line text-sm tabular-nums transition-opacity duration-300 lg:text-base', refreshing && 'opacity-60')}>
    {quote.tiers.map((tier) => (
      <div key={tier.minWorkers} className="flex justify-between gap-4 border-b border-line py-4">
        <dt className="text-secondary">{tierLabel(tier)}</dt>
        <dd className="font-medium">{pesosFromCents(tier.amountCents)}</dd>
      </div>
    ))}
    <div className="flex justify-between gap-4 pt-4 font-medium">
      <dt>Total al mes, sin IVA</dt>
      <dd>{pesosFromCents(quote.monthlyPriceCents)}</dd>
    </div>
  </dl>
);
