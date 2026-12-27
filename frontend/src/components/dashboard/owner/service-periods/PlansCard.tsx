import { FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineCheck } from 'react-icons/hi2';
import type { TPlan } from '@/schemas/company/plan/plan.schemas';
import { cn } from '@/utils/cn';
import { formatMoney } from '@/utils/formatMoney';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { LinkButton } from '../../ui/buttons/LinkButton';
import { Badge } from '../../ui/data-display/Badge';
import { Card } from '../../ui/data-display/Card';

type TPlansCardProps = {
  plans: TPlan[];
  currentPlanName: string | null;
};

// Los planes del catálogo (ordenados por precio); el cambio se pide por WhatsApp.
export const PlansCard = ({ plans, currentPlanName }: TPlansCardProps) => (
  <Card title="Planes" description="Todos incluyen lo mismo; cambia cuántos trabajadores activos puedes tener.">
    <div className="grid gap-4 sm:grid-cols-3">
      {plans.map((plan) => {
        const isCurrent = plan.name === currentPlanName;
        return (
          <div key={plan.id} className={cn('flex flex-col gap-4 rounded-xl border p-4', isCurrent ? 'border-brand bg-brand/5' : 'border-line bg-card')}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-main lg:text-sm">{plan.name}</span>
              {isCurrent && <Badge tone="primary">Tu plan</Badge>}
            </div>
            <div className="flex flex-col gap-1">
              <span className="tabular-nums text-lg font-semibold text-main lg:text-xl">
                {formatMoney(plan.monthlyPriceCents)}
                <span className="text-xs font-normal text-secondary lg:text-sm"> al mes</span>
              </span>
              <span className="text-xs text-secondary lg:text-sm">Hasta {plan.workerLimit} trabajadores</span>
            </div>
            {isCurrent ? (
              <ActionButton variant="outline" width="full" disabled>
                <HiOutlineCheck aria-hidden />
                Plan actual
              </ActionButton>
            ) : (
              <LinkButton href="https://wa.me/" variant="outline" width="full">
                <FaWhatsapp aria-hidden />
                Cambiar a {plan.name}
              </LinkButton>
            )}
          </div>
        );
      })}
    </div>
  </Card>
);
