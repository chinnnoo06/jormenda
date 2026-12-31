import type { TCompanyForOwner } from '@/schemas/company/company.schemas';
import { PERSON_TYPE_LABEL } from '@/utils/data/dashboard/companyLabels';
import { Card } from '../../ui/data-display/Card';
import { InfoList } from '../../ui/data-display/InfoList';

// Los datos legales solo se consultan: una vez aprobada la empresa, el dueño no los cambia desde la app.
export const CompanyLegalCard = ({ company }: { company: TCompanyForOwner }) => (
  <Card
    title="Datos legales"
    description={
      <>
        Se registraron al dar de alta tu empresa. Para cambiar la razón social,{' '}
        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="font-medium text-brand underline underline-offset-4 outline-none transition-colors duration-300 hover:text-brand-hover focus-visible:text-brand-hover">
          escríbenos por WhatsApp
        </a>
        .
      </>
    }
  >
    <InfoList
      items={[
        { label: 'Tipo de persona', value: PERSON_TYPE_LABEL[company.personType] },
        { label: 'Razón social', value: company.legalName },
        { label: 'RFC', value: company.rfc },
      ]}
    />
  </Card>
);
