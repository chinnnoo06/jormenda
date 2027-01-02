import type { TCompanyFounder } from '@/schemas/company/company.schemas';
import { formatLocalDate, todayIn } from '@/utils/formatDate';
import { Badge } from '../../ui/data-display/Badge';
import { Card } from '../../ui/data-display/Card';
import { InfoList } from '../../ui/data-display/InfoList';

// Beneficios de fundadora: descuento en los pagos y lugares extra, cada uno con su fecha de fin.
export const FounderCard = ({ founder, timeZone }: { founder: TCompanyFounder; timeZone: string }) => {
  const today = todayIn(timeZone);
  const until = (date: string) => (today > date ? `Terminó el ${formatLocalDate(date)}` : `Hasta el ${formatLocalDate(date)}`);

  return (
    <Card title="Empresa fundadora" description={`Eres de las primeras empresas en Jormenda, desde el ${formatLocalDate(founder.since)}.`} action={<Badge tone="primary">Fundadora</Badge>}>
      <InfoList
        items={[
          { label: `${founder.discountPercent} % de descuento`, value: until(founder.discountUntil) },
          { label: 'Lugares extra', value: founder.growthBonus > 0 ? `${founder.growthBonus} · ${until(founder.growthUntil)}` : until(founder.growthUntil) },
        ]}
      />
    </Card>
  );
};
