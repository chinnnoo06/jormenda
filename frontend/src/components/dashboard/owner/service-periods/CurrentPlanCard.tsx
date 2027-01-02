import type { TCompanyPlan } from '@/schemas/company/company.schemas';
import { COMPANY_SERVICE } from '@/utils/data/dashboard/companyLabels';
import { BILLING_CYCLE_LABEL } from '@/utils/data/dashboard/servicePeriodOptions';
import { formatLocalDate } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';
import { getScheduledFirstPeriod } from '@/utils/dashboard/servicePeriodStatus';
import { Badge } from '../../ui/data-display/Badge';
import { Card } from '../../ui/data-display/Card';
import { InfoList } from '../../ui/data-display/InfoList';
import { ProgressBar } from '../../ui/feedback/ProgressBar';
import { QuotePlanButton } from './quote/QuotePlanButton';

const isTrial = (status: TCompanyPlan['service']['status']) => status.startsWith('trial');

// El servicio de hoy: la prueba o el periodo pagado que corre, y cuántos trabajadores activos caben.
export const CurrentPlanCard = ({ companyPlan }: { companyPlan: TCompanyPlan }) => {
  const { service, currentPeriod, activeWorkersCount, workerLimit, founder, validationStatus, servicePeriods } = companyPlan;
  const trial = isTrial(service.status);
  const scheduled = getScheduledFirstPeriod(service.status, servicePeriods);
  const canContract = validationStatus === 'approved' && !scheduled;
  const description =
    service.status === 'trial'
      ? 'Durante la prueba usas Jormenda completo, sin pagar.'
      : trial
        ? 'Tu prueba terminó. Tus registros se conservan completos: contrata para volver a operar.'
        : 'Cotiza tu renovación o más lugares y contrata por WhatsApp.';

  return (
    <Card
      title="Tu servicio"
      description={description}
      action={
        canContract && (
          <QuotePlanButton companyPlan={companyPlan} variant={service.status === 'active' ? 'outline' : 'primary'}>
            {currentPeriod ? 'Renovar o ampliar' : 'Cotizar y contratar'}
          </QuotePlanButton>
        )
      }
    >
      <InfoList
        items={[
          { label: 'Estado', value: <Badge tone={COMPANY_SERVICE[service.status].tone}>{COMPANY_SERVICE[service.status].label}</Badge> },
          ...(currentPeriod
            ? [
                { label: 'Lugares contratados', value: currentPeriod.seats },
                { label: 'Ciclo', value: `${BILLING_CYCLE_LABEL[currentPeriod.billingCycle]} · ${formatMoney(currentPeriod.monthlyPriceCents)} al mes` },
              ]
            : []),
          {
            label: 'Trabajadores activos',
            value: (
              <span className="flex flex-col gap-2">
                {activeWorkersCount} de {workerLimit}
                {founder && founder.growthBonus > 0 && <span className="font-normal text-secondary">Incluye {founder.growthBonus} lugares extra de fundadora</span>}
                <ProgressBar value={workerLimit ? Math.min((activeWorkersCount / workerLimit) * 100, 100) : 100} tone="brand" label="Trabajadores activos contra los lugares" />
              </span>
            ),
          },
          { label: trial ? 'Prueba hasta' : 'Pagado hasta', value: service.endsOn ? formatLocalDate(service.endsOn) : '—' },
          ...(scheduled
            ? [{ label: 'Pago registrado', value: `${scheduled.seats} lugares del ${formatLocalDate(scheduled.startDate)} al ${formatLocalDate(scheduled.endDate)}` }]
            : []),
          ...(service.status === 'trial_read_only' && service.graceEndsOn ? [{ label: 'Solo consulta hasta', value: formatLocalDate(service.graceEndsOn) }] : []),
        ]}
      />
    </Card>
  );
};
