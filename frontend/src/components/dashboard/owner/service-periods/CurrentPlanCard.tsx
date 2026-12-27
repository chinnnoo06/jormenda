import { FaWhatsapp } from 'react-icons/fa6';
import type { TCompanyPlan } from '@/schemas/company/company.schemas';
import { COMPANY_SERVICE } from '@/utils/data/dashboard/companyLabels';
import { formatLocalDate } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';
import { LinkButton } from '../../ui/buttons/LinkButton';
import { Badge } from '../../ui/data-display/Badge';
import { Card } from '../../ui/data-display/Card';
import { InfoList } from '../../ui/data-display/InfoList';
import { ProgressBar } from '../../ui/feedback/ProgressBar';

export const CurrentPlanCard = ({ companyPlan }: { companyPlan: TCompanyPlan }) => {
  const { plan, service, activeWorkersCount } = companyPlan;

  return (
    <Card
      title="Tu plan"
      description="Las renovaciones y los cambios de plan se hacen por WhatsApp. Precios en pesos mexicanos, más IVA en caso de requerir factura."
      action={
        <LinkButton href="https://wa.me/" variant={service.status === 'active' ? 'outline' : 'primary'}>
          <FaWhatsapp aria-hidden />
          Renovar por WhatsApp
        </LinkButton>
      }
    >
      <InfoList
        items={[
          { label: 'Plan', value: plan ? `${plan.name} · ${formatMoney(plan.monthlyPriceCents)} al mes` : 'Sin plan vigente' },
          {
            label: 'Trabajadores activos',
            value: plan ? (
              <span className="flex flex-col gap-2">
                {activeWorkersCount} de {plan.workerLimit}
                <ProgressBar value={Math.min((activeWorkersCount / plan.workerLimit) * 100, 100)} tone="brand" label="Trabajadores activos contra el límite del plan" />
              </span>
            ) : (
              activeWorkersCount
            ),
          },
          { label: 'Servicio', value: <Badge tone={COMPANY_SERVICE[service.status].tone}>{COMPANY_SERVICE[service.status].label}</Badge> },
          { label: 'Pagado hasta', value: service.endsOn ? formatLocalDate(service.endsOn) : '—' },
        ]}
      />
    </Card>
  );
};
