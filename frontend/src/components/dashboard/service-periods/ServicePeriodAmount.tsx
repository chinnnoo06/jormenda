import type { TServicePeriodForOwner } from '@/schemas/company/service-period/service-period.schemas';
import { formatMoney } from '@/utils/formatMoney';

type TServicePeriodAmountProps = Pick<TServicePeriodForOwner, 'totalCents' | 'vatCents' | 'isComplimentary'>;

// Lo que se cobró (total con IVA) y debajo, si aplica, el IVA incluido o que fue cortesía. Lo comparten el admin y el dueño.
export const ServicePeriodAmount = ({ totalCents, vatCents, isComplimentary }: TServicePeriodAmountProps) => (
  <span className="flex flex-col items-end gap-1 tabular-nums">
    {formatMoney(totalCents)}
    {isComplimentary ? (
      <span className="text-secondary">Cortesía</span>
    ) : (
      vatCents > 0 && <span className="text-secondary">Incluye IVA de {formatMoney(vatCents)}</span>
    )}
  </span>
);
