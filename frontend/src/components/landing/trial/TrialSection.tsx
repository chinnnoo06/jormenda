import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Checks } from '@/components/landing/ui/Checks';
import { H2, LANDING_SHELL, LEAD } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { TRIAL, TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';

type TTrialSectionProps = {
  title?: string;
  text?: string;
};

// Cierre de las páginas interiores: lleva a la prueba (hoy por WhatsApp; con el registro público, a la página de registro).
export const TrialSection = ({ title = `Pruébalo ${TRIAL.days} días con tu equipo`, text = 'Crea tu cuenta y empieza con todas las funciones.' }: TTrialSectionProps) => {
  return (
    <section id="prueba" className={cn(LANDING_SHELL, 'mt-24 scroll-mt-25 md:mt-50')}>
      <div className="flex flex-col items-start">
        <h2 className={H2}>{title}</h2>
        <p className={cn(LEAD, 'mt-4 mb-7 max-w-140 md:mt-6 md:mb-10')}>{text}</p>
        <Checks items={['Sin tarjeta', 'Todas las funciones', `${TRIAL.readOnlyDays} días más para exportar tus registros`]} />
        <LinkButton href={TRIAL_HREF} className="mt-8 md:mt-10">{TRIAL_CTA}</LinkButton>
      </div>
    </section>
  );
};
