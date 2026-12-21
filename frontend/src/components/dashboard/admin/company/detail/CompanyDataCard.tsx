import { Card } from '@/components/dashboard/ui/data-display/Card';
import { InfoList } from '@/components/dashboard/ui/data-display/InfoList';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { PERSON_TYPE_LABEL } from '@/utils/data/dashboard/companyLabels';
import { UpdateCompanyLegalNameButton } from './update-legal-name/UpdateCompanyLegalNameButton';

type TCompanyDataCardProps = {
  company: TCompanyForAdmin;
};

export const CompanyDataCard = ({ company }: TCompanyDataCardProps) => (
  <Card
    className="min-w-0 lg:w-4/7"
    title="Empresa"
    description="Datos fiscales con los que se registró."
    action={<UpdateCompanyLegalNameButton company={company} />}
  >
    <InfoList
      items={[
        { label: 'Razón social', value: company.legalName },
        { label: 'Tipo de persona', value: PERSON_TYPE_LABEL[company.personType] },
        { label: 'RFC', value: company.rfc },
        { label: 'Giro', value: company.industry.name },
        { label: 'Estado', value: company.state.name },
      ]}
    />
  </Card>
);
