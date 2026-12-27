import type { TValidationStatus } from '@/schemas/company/company.schemas';
import type { TServiceStatus } from '@/schemas/company/service-period/service-period.schemas';
import { COMPANY_SERVICE, COMPANY_VALIDATION } from '@/utils/data/dashboard/companyLabels';
import { Badge } from '../../ui/data-display/Badge';

type TCompanyStatusBadgesProps = {
  validation: TValidationStatus;
  service?: TServiceStatus | null;
};

// Estado de validación y, si está aprobada, estado del servicio.
export const CompanyStatusBadges = ({ validation, service }: TCompanyStatusBadgesProps) => (
  <span className="flex flex-wrap gap-1">
    {validation !== 'approved' || !service ? (
      <Badge tone={COMPANY_VALIDATION[validation].tone}>{COMPANY_VALIDATION[validation].label}</Badge>
    ) : (
      <Badge tone={COMPANY_SERVICE[service].tone}>{COMPANY_SERVICE[service].label}</Badge>
    )}
  </span>
);
