import { InfoList } from '@/components/dashboard/ui/data-display/InfoList';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';
import { Skeleton } from '@/components/dashboard/ui/shadcn/skeleton';
import type { TServicePeriodPreview } from '@/services/company/service-period.service';
import { cn } from '@/utils/cn';
import { BILLING_CYCLE_LABEL } from '@/utils/data/dashboard/servicePeriodOptions';
import { formatLocalDate } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';

type TServicePeriodQuoteProps = {
  preview: TServicePeriodPreview | undefined;
  refreshing: boolean;
  audience?: 'admin' | 'owner';
};

// Lo que se va a registrar (admin) o la cotización del dueño, calculado por el backend: fechas, precio, descuento de fundadora,
// subtotal, IVA y total. Una cortesía muestra el precio de lista y total 0.
export const ServicePeriodQuote = ({ preview, refreshing, audience = 'admin' }: TServicePeriodQuoteProps) => {
  const isOwner = audience === 'owner';

  if (!preview) return <Skeleton className="h-48 rounded-xl" />;
  if (preview.error) return <Notice title={isOwner ? 'No se puede cotizar así' : 'No se puede registrar así'}>{preview.error}</Notice>;

  const quote = preview.quote;
  if (!quote) return null;

  return (
    <div className={cn('flex flex-col gap-4 rounded-xl bg-surface p-4 transition-opacity duration-300', refreshing && 'opacity-60')}>
      <div className="flex flex-col gap-1">
        <span className="text-xs text-secondary lg:text-sm">{quote.isComplimentary ? 'Cortesía: sin costo' : isOwner ? 'Total a pagar' : 'Total a cobrar'}</span>
        <span className="tabular-nums text-lg font-semibold text-main lg:text-xl">{formatMoney(quote.totalCents)}</span>
      </div>
      <InfoList
        items={[
          { label: 'Periodo', value: `${formatLocalDate(quote.startDate)} – ${formatLocalDate(quote.endDate)}` },
          { label: 'Lugares', value: quote.seats },
          { label: 'Ciclo', value: `${BILLING_CYCLE_LABEL[quote.billingCycle]} · ${quote.months} ${quote.months === 1 ? 'mes' : 'meses'}` },
          { label: 'Precio mensual', value: formatMoney(quote.monthlyPriceCents) },
          ...(quote.discountPercent > 0 ? [{ label: 'Descuento de fundadora', value: `${quote.discountPercent} % en ${quote.discountedMonths} de ${quote.months} ${quote.months === 1 ? 'mes' : 'meses'}` }] : []),
          ...(quote.isComplimentary
            ? []
            : [
                { label: 'Subtotal', value: formatMoney(quote.amountCents) },
                { label: `IVA (${quote.vatPercent} %)`, value: formatMoney(quote.vatCents) },
              ]),
        ]}
      />
      {quote.cutOn && (
        <p className="text-xs text-secondary lg:text-sm">
          {isOwner ? 'Tu periodo vigente' : 'El periodo vigente'} se corta al {formatLocalDate(quote.cutOn)} y se cobra solo la diferencia de los meses que faltan.
        </p>
      )}
      {quote.becomesFounder && (
        <p className="text-xs font-medium text-main lg:text-sm">{isOwner ? 'Con este pago entras como fundadora: el descuento ya está aplicado.' : 'Con este pago la empresa entra como fundadora.'}</p>
      )}
    </div>
  );
};
