import { FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useGetCompanyPlan } from '@/hooks/company/useGetCompanyPlan';
import type { TCompanyPlan } from '@/schemas/company/company.schemas';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { formatLocalDate } from '@/utils/formatDate';
import { getScheduledFirstPeriod } from '@/utils/dashboard/servicePeriodStatus';
import { LinkButton } from '../../ui/buttons/LinkButton';
import { Notice } from '../../ui/feedback/Notice';

const PLAN_URL = '/empresa/ajustes/plan';

const daysText = (days: number) => (days === 0 ? 'hoy' : `en ${days} ${days === 1 ? 'día' : 'días'}`);

// Las fechas y el estado salen de GET /company/plan, la misma caché que la tarjeta de la barra lateral: los dos siempre dicen lo mismo.
// En la prueba, el siguiente paso depende de la validación: activar la cuenta, esperar la revisión o contratar.
const getContent = ({ service, validationStatus, servicePeriods }: TCompanyPlan) => {
  const { status, endsOn, graceEndsOn, daysLeft } = service;
  const endDate = endsOn ? formatLocalDate(endsOn) : '';
  const scheduled = getScheduledFirstPeriod(status, servicePeriods);
  const nextStep = scheduled
    ? `Tu pago ya está registrado: tus ${scheduled.seats} lugares empiezan el ${formatLocalDate(scheduled.startDate)}.`
    : validationStatus === 'approved'
      ? 'Tu cuenta ya está aprobada: cotiza y contrata para no perder acceso.'
      : validationStatus === 'pending'
        ? 'Estamos revisando tus datos; al aprobarla podrás contratar.'
        : 'Activa tu cuenta para poder contratar.';

  if (status === 'trial') {
    return {
      tone: 'neutral' as const,
      title: daysLeft === 0 ? 'Tu prueba gratis termina hoy' : `Tu prueba gratis termina ${daysText(daysLeft ?? 0)} (${endDate})`,
      text: nextStep,
    };
  }
  if (status === 'trial_read_only') {
    return {
      tone: 'alert' as const,
      title: 'Terminó tu prueba: solo puedes consultar',
      text: `Tu gente no puede marcar y no puedes crear ni editar nada. Puedes consultar y descargar tu información hasta el ${graceEndsOn ? formatLocalDate(graceEndsOn) : endDate}. ${nextStep}`,
    };
  }
  if (status === 'expiring_soon') {
    return {
      tone: 'alert' as const,
      title: daysLeft === 0 ? 'Tu servicio vence hoy' : `Tu servicio vence el ${endDate}`,
      text: `${daysLeft === 0 ? 'Mañana' : `En ${daysLeft} ${daysLeft === 1 ? 'día' : 'días'}`} entra en periodo de gracia. Renueva por WhatsApp para que tu gente siga marcando sin interrupciones.`,
    };
  }
  if (status === 'grace') {
    return {
      tone: 'alert' as const,
      title: 'Tu servicio está en periodo de gracia',
      text: `Venció el ${endDate}. Tienes hasta el ${graceEndsOn ? formatLocalDate(graceEndsOn) : endDate} para renovar por WhatsApp; después solo podrás consultar.`,
    };
  }
  if (status === 'expired') {
    return {
      tone: 'alert' as const,
      title: 'Tu servicio venció: solo puedes consultar',
      text: 'Tu gente no puede marcar y no puedes crear, editar ni borrar nada. Renueva por WhatsApp para reactivarlo.',
    };
  }
  return null;
};

export const ServiceBanner = () => {
  const { data } = useGetCompanyPlan();

  const content = data && getContent(data);
  if (!data || !content) return null;

  const isTrial = data.service.status.startsWith('trial');
  const canContract = data.validationStatus === 'approved';
  const urgent = content.tone === 'alert';
  const scheduled = getScheduledFirstPeriod(data.service.status, data.servicePeriods);

  return (
    <Notice
      tone={content.tone}
      title={content.title}
      action={
        scheduled ? (
          <LinkButton href={PLAN_URL} variant="outline">
            Ver mi plan
            <HiOutlineArrowRight aria-hidden />
          </LinkButton>
        ) : isTrial && !canContract ? (
          <LinkButton href={PLAN_URL} variant={urgent ? 'primary' : 'outline'}>
            {data.validationStatus === 'pending' ? 'Ver mi plan' : data.validationStatus === 'rejected' ? 'Corregir mis datos' : 'Activar mi cuenta'}
            <HiOutlineArrowRight aria-hidden />
          </LinkButton>
        ) : isTrial ? (
          <LinkButton href={PLAN_URL} variant={urgent ? 'primary' : 'outline'}>
            Cotizar y contratar
            <HiOutlineArrowRight aria-hidden />
          </LinkButton>
        ) : (
          <LinkButton href={`${CONTACT_WHATSAPP.url}?text=${encodeURIComponent('Hola, quiero renovar mi servicio de Jormenda.')}`} variant={urgent && data.service.status !== 'expiring_soon' ? 'primary' : 'outline'}>
            <FaWhatsapp aria-hidden />
            Renovar por WhatsApp
          </LinkButton>
        )
      }
    >
      {content.text}
    </Notice>
  );
};
