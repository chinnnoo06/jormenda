import type { TCompanyForOwner } from '@/schemas/company/company.schemas';
import { PERSON_TYPE_LABEL } from '@/utils/data/dashboard/companyLabels';
import { cn } from '@/utils/cn';
import { Card } from '../../ui/data-display/Card';
import { InfoList } from '../../ui/data-display/InfoList';
import { FOCUS_RING } from '../../ui/styles';

// Los datos legales solo se consultan: una vez aprobada la empresa, el dueño no los cambia desde la app.
export const CompanyLegalCard = ({ company }: { company: TCompanyForOwner }) => (
  <Card
    title="Datos legales"
    description={
      <>
        Se registraron al dar de alta tu empresa. Para cambiar la razón social,{' '}
        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className={cn('font-medium text-brand underline underline-offset-4 transition-colors duration-300 hover:text-brand-hover', FOCUS_RING)}>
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
