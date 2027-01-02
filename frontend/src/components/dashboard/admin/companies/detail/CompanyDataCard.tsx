import { Card } from '@/components/dashboard/ui/data-display/Card';
import { InfoList } from '@/components/dashboard/ui/data-display/InfoList';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { PERSON_TYPE_LABEL } from '@/utils/data/dashboard/companyLabels';
import { UpdateCompanyLegalNameButton } from './update-legal-name/UpdateCompanyLegalNameButton';

const NOT_CAPTURED = 'Sin capturar';

// Los datos legales y el domicilio llegan al activar la cuenta; antes, «Sin capturar». La razón social solo se cambia ya aprobada.
export const CompanyDataCard = ({ company }: { company: TCompanyForAdmin }) => (
  <Card
    className="min-w-0 lg:w-4/7"
    title="Empresa"
    description={company.validationStatus === 'not_submitted' ? 'El dueño todavía no captura sus datos legales.' : 'Datos legales con los que activó la cuenta.'}
    action={company.validationStatus === 'approved' && <UpdateCompanyLegalNameButton company={company} />}
  >
    <InfoList
      items={[
        { label: 'Nombre comercial', value: company.tradeName },
        { label: 'Razón social', value: company.legalName ?? NOT_CAPTURED },
        { label: 'Tipo de persona', value: company.personType ? PERSON_TYPE_LABEL[company.personType] : NOT_CAPTURED },
        { label: 'RFC', value: company.rfc ?? NOT_CAPTURED },
        { label: 'Domicilio', value: company.address ?? NOT_CAPTURED },
        { label: 'Giro', value: company.industry.name },
        { label: 'Estado', value: company.state.name },
      ]}
    />
  </Card>
);
