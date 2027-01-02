import type { TPricingCatalog, TPricingTier } from '@/schemas/catalog/catalog.response.schemas';
import type { TCompanyPlan } from '@/schemas/company/company.schemas';
import { formatMoney } from '@/utils/formatMoney';
import { Card } from '../../ui/data-display/Card';
import { InfoList } from '../../ui/data-display/InfoList';
import { QuotePlanButton } from './quote/QuotePlanButton';

// El primer tramo cobra un precio base por todos sus lugares; los siguientes, por cada lugar de más.
const tierPrice = (tier: TPricingTier) =>
  tier.baseCents !== null ? `${formatMoney(tier.baseCents)} al mes en total` : `${formatMoney(tier.perWorkerCents ?? 0)} al mes por cada lugar`;

type TPricingCardProps = {
  pricing: TPricingCatalog;
  companyPlan: TCompanyPlan;
};

// Los precios por lugares, graduados por tramos, y la cotización con el precio real.
export const PricingCard = ({ pricing, companyPlan }: TPricingCardProps) => {
  const lastTier = pricing.tiers.at(-1);

  return (
    <Card
      title="Precios"
      description="Pagas por lugares: cuántos trabajadores activos puedes tener a la vez."
      action={<QuotePlanButton companyPlan={companyPlan} />}
    >
      <div className="flex flex-col gap-4">
        <InfoList
          items={[
            ...pricing.tiers.map((tier, index) => ({
              label: index === 0 ? `Hasta ${tier.maxWorkers} lugares` : `Del ${tier.minWorkers} al ${tier.maxWorkers}`,
              value: tierPrice(tier),
            })),
            ...(lastTier ? [{ label: `Más de ${lastTier.maxWorkers}`, value: 'Precio a la medida' }] : []),
            { label: 'Pago anual', value: `Pagas ${pricing.annualMonthsPaid} de cada 12 meses` },
          ]}
        />
        <p className="text-xs text-secondary lg:text-sm">Precios en pesos mexicanos{pricing.vatPercent > 0 && ', más IVA'}.</p>
      </div>
    </Card>
  );
};
