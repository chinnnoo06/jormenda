import type { TCompanyForOwner } from '@/schemas/company/company.schemas';
import { PERSON_TYPE_LABEL } from '@/utils/data/dashboard/companyLabels';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { Card } from '../../ui/data-display/Card';
import { InfoList } from '../../ui/data-display/InfoList';
import { SubmitCompanyButton } from '../activation/submit/SubmitCompanyButton';

const NOT_CAPTURED = 'Sin capturar';

// Los datos legales se capturan al activar la cuenta (o se corrigen tras un rechazo). Ya aprobada, el dueño no los cambia desde la app.
export const CompanyLegalCard = ({ company }: { company: TCompanyForOwner }) => {
  const { validationStatus } = company;
  const canSubmit = validationStatus === 'not_submitted' || validationStatus === 'rejected';

  return (
    <Card
      title="Datos legales"
      description={
        validationStatus === 'not_submitted' ? (
          'Los capturas al activar tu cuenta, cuando quieras contratar.'
        ) : validationStatus === 'pending' ? (
          'Los estamos revisando. Te avisamos por correo en cuanto terminemos.'
        ) : validationStatus === 'rejected' ? (
          'Corrígelos y los volvemos a revisar.'
        ) : (
          <>
            Ya están validados. Para cambiar la razón social,{' '}
            <a href={`${CONTACT_WHATSAPP.url}?text=${encodeURIComponent(`Hola, necesito cambiar la razón social de ${company.tradeName}.`)}`} target="_blank" rel="noopener noreferrer" className="font-medium text-brand underline underline-offset-4 outline-none transition-colors duration-300 hover:text-brand-hover focus-visible:text-brand-hover">
              escríbenos por WhatsApp
            </a>
            .
          </>
        )
      }
      action={canSubmit && <SubmitCompanyButton rejected={validationStatus === 'rejected'} variant="outline" />}
    >
      <InfoList
        items={[
          { label: 'Tipo de persona', value: company.personType ? PERSON_TYPE_LABEL[company.personType] : NOT_CAPTURED },
          { label: 'Razón social', value: company.legalName ?? NOT_CAPTURED },
          { label: 'RFC', value: company.rfc ?? NOT_CAPTURED },
          ...(validationStatus !== 'approved' ? [{ label: 'Domicilio', value: company.address ?? NOT_CAPTURED }] : []),
        ]}
      />
    </Card>
  );
};
