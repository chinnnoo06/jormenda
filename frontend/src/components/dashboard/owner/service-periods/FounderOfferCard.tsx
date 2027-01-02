import type { TPricingCatalog } from '@/schemas/catalog/catalog.response.schemas';
import { formatLocalDate } from '@/utils/formatDate';
import { Badge } from '../../ui/data-display/Badge';
import { Card } from '../../ui/data-display/Card';
import { InfoList } from '../../ui/data-display/InfoList';

// Oferta para las que todavía no pagan: se vuelve fundadora sola con su primer pago, mientras queden lugares y antes de la fecha límite.
export const FounderOfferCard = ({ founder }: { founder: TPricingCatalog['founder'] }) => (
  <Card
    title="Oferta para empresas fundadoras"
    description={`Las primeras ${founder.spots} empresas que contraten hasta el ${formatLocalDate(founder.deadline)} la reciben solas con su primer pago, sin códigos.`}
    action={<Badge tone="primary">{founder.spotsLeft === 1 ? 'Queda 1 lugar' : `Quedan ${founder.spotsLeft} lugares`}</Badge>}
  >
    <InfoList
      items={[
        { label: `${founder.discountPercent} % de descuento`, value: `En los pagos de tus primeros ${founder.months} meses` },
        { label: `${founder.growthPercent} % de lugares extra`, value: `Hasta ${founder.growthMax} lugares, durante ${founder.growthMonths} meses` },
      ]}
    />
  </Card>
);
