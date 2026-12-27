import { FaWhatsapp } from 'react-icons/fa6';
import { useGetCompanyPlan } from '@/hooks/company/useGetCompanyPlan';
import type { TCompanyService } from '@/schemas/company/service-period/service-period.schemas';
import { formatLocalDate } from '@/utils/formatDate';
import { LinkButton } from '../../ui/buttons/LinkButton';
import { Notice } from '../../ui/feedback/Notice';

// Las fechas y el estado salen de GET /company/plan, la misma caché que la tarjeta de la barra lateral: los dos siempre dicen lo mismo.
const getContent = ({ status, endsOn, graceEndsOn, daysLeft }: TCompanyService) => {
  const endDate = endsOn ? formatLocalDate(endsOn) : null;

  if (status === 'expiring_soon') {
    return {
      title: daysLeft === 0 ? 'Tu servicio vence hoy' : `Tu servicio vence el ${endDate}`,
      text: `${daysLeft === 0 ? 'Mañana' : `En ${daysLeft} ${daysLeft === 1 ? 'día' : 'días'}`} entra en periodo de gracia. Renueva por WhatsApp para que tu gente siga marcando sin interrupciones.`,
    };
  }
  if (status === 'grace') {
    return {
      title: 'Tu servicio está en periodo de gracia',
      text: `Venció el ${endDate}. Tienes hasta el ${graceEndsOn ? formatLocalDate(graceEndsOn) : endDate} para renovar por WhatsApp; después solo podrás consultar.`,
    };
  }
  if (status === 'expired') {
    return {
      title: 'Tu servicio venció: solo puedes consultar',
      text: 'Tu gente no puede marcar y no puedes crear, editar ni borrar nada. Renueva por WhatsApp para reactivarlo.',
    };
  }
  return null;
};

export const ServiceBanner = () => {
  const { data } = useGetCompanyPlan();

  const content = data && getContent(data.service);
  if (!data || !content) return null;

  return (
    <Notice
      title={content.title}
      action={
        <LinkButton href="https://wa.me/" variant={data.service.status === 'expired' ? 'primary' : 'outline'}>
          <FaWhatsapp aria-hidden />
          Renovar por WhatsApp
        </LinkButton>
      }
    >
      {content.text}
    </Notice>
  );
};
