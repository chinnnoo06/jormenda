import { TriangleAlert } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import type { TServiceBannerState } from '@/types/layout';
import { PLAN } from '@/utils/data/company';
import { cn } from '@/utils/cn';
import { LinkButton } from '../ui/buttons/LinkButton';

type TServiceBannerProps = {
  state: TServiceBannerState;
};

const CONTENT = {
  expiring: {
    title: `Tu servicio vence el ${PLAN.expiresAt}`,
    text: `Faltan ${PLAN.daysLeft} días. Renueva por WhatsApp para que tu gente siga marcando sin interrupciones.`,
  },
  grace: {
    title: 'Tu servicio está en periodo de gracia',
    text: `Venció el ${PLAN.expiresAt}. Tienes ${PLAN.graceDays} días para renovar; después solo podrás consultar.`,
  },
  expired: {
    title: 'Tu servicio venció: solo puedes consultar',
    text: 'Tu gente no puede marcar y no puedes crear, editar ni borrar nada. Renueva por WhatsApp para reactivarlo.',
  },
} as const;

// Aviso del servicio por vencer (desde 15 días antes), en gracia o vencido. Va en ámbar: el rojo no es error.
export const ServiceBanner = ({ state }: TServiceBannerProps) => {
  const { title, text } = CONTENT[state];

  return (
    <div className="pt-2">
      <div role="status" className={cn('flex flex-col gap-3 rounded-lg border px-4 py-3 sm:flex-row sm:items-center', state === 'expired' ? 'border-alert bg-alert/15' : 'border-alert/30 bg-alert/8')}>
        <TriangleAlert className="hidden size-4 shrink-0 text-alert sm:block" aria-hidden />
        <div className="flex-1">
          <p className="text-sm font-semibold text-alert">{title}</p>
          <p className="text-sm text-muted-foreground">{text}</p>
        </div>
        <LinkButton href="https://wa.me/" variant={state === 'expired' ? 'primary' : 'outline'}>
          <FaWhatsapp aria-hidden />
          Renovar por WhatsApp
        </LinkButton>
      </div>
    </div>
  );
};
