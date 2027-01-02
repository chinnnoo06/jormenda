import type { TCompanyPlan } from '@/schemas/company/company.schemas';
import { COMPANY_VALIDATION } from '@/utils/data/dashboard/companyLabels';
import { Badge } from '../../ui/data-display/Badge';
import { Card } from '../../ui/data-display/Card';
import { Notice } from '../../ui/feedback/Notice';
import { QuotePlanButton } from '../service-periods/quote/QuotePlanButton';
import { ReviewTimeline } from './ReviewTimeline';
import { SubmitCompanyButton } from './submit/SubmitCompanyButton';

type TActivationCardProps = {
  companyPlan: TCompanyPlan;
  rejectionReason: string | null;
};

// Del registro a contratar: activar la cuenta, la revisión y, ya aprobada, el primer pago. Con un periodo pagado ya no sale.
export const ActivationCard = ({ companyPlan, rejectionReason }: TActivationCardProps) => {
  const { validationStatus, servicePeriods } = companyPlan;
  if (validationStatus === 'approved' && servicePeriods.length > 0) return null;

  const badge = <Badge tone={COMPANY_VALIDATION[validationStatus].tone}>{COMPANY_VALIDATION[validationStatus].label}</Badge>;

  if (validationStatus === 'not_submitted') {
    return (
      <Card title="Activa tu cuenta" description="Para contratar, captura los datos legales de tu empresa. Los validamos en el SAT y después eliges tus lugares." action={<SubmitCompanyButton />}>
        <ReviewTimeline step="submit" />
      </Card>
    );
  }
  if (validationStatus === 'pending') {
    return (
      <Card title="Estamos revisando tus datos" description="Te avisamos por correo en cuanto terminemos. Mientras, sigues usando Jormenda con normalidad." action={badge}>
        <ReviewTimeline step="review" />
      </Card>
    );
  }
  if (validationStatus === 'rejected') {
    return (
      <Card title="Necesitamos que corrijas tus datos" description="Corrígelos y los volvemos a revisar." action={<SubmitCompanyButton rejected />}>
        <Notice title="Motivo del rechazo">{rejectionReason ?? 'Escríbenos por WhatsApp y te explicamos.'}</Notice>
      </Card>
    );
  }
  return (
    <Card
      title="Tu cuenta está aprobada"
      description="Cotiza tus lugares, mensual o anual, y contrata por WhatsApp con esa cotización. En cuanto llegue tu pago, lo registramos."
      action={<QuotePlanButton companyPlan={companyPlan} variant="primary">Cotizar y contratar</QuotePlanButton>}
    >
      <ReviewTimeline step="pay" />
    </Card>
  );
};
