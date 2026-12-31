import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { LANDING_SHELL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { TRIAL, TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';

const CALL_HREF = `${CONTACT_WHATSAPP.url}?text=${encodeURIComponent('Hola, vi la demo de Jormenda y quiero agendar una llamada.')}`;

export const DemoNextSteps = () => {
  return (
    <section className={cn(LANDING_SHELL, 'mt-15 md:mt-30')}>
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
        <div className="flex flex-col items-start gap-6 rounded-landing-card-sm bg-brand p-6.5 py-10 text-on-brand md:rounded-landing-card md:p-15">
          <div><h2 className="text-[28px]/[1.1] font-semibold tracking-[-0.02em] md:text-[40px]/[1.08]">Pruébalo con tu equipo</h2><p className="mt-3 text-[17px]/[1.4] text-on-brand/90 md:text-[20px]/[1.4]">{TRIAL.days} días con todas las funciones y sin tarjeta.</p></div>
          <LinkButton href={TRIAL_HREF} variant="light" className="mt-auto">{TRIAL_CTA}</LinkButton>
        </div>
        <div className="flex flex-col items-start gap-6 rounded-landing-card-sm bg-card p-6.5 py-10 md:rounded-landing-card md:p-15">
          <div><h2 className="text-[28px]/[1.1] font-semibold tracking-[-0.02em] md:text-[40px]/[1.08]">¿Vemos tu caso?</h2><p className="mt-3 text-[17px]/[1.4] text-secondary md:text-[20px]/[1.4]">Cuéntanos de tus turnos y tu gente. Agendamos una llamada corta.</p></div>
          <LinkButton href={CALL_HREF} variant="dark" className="mt-auto">Agendar una llamada</LinkButton>
        </div>
      </div>
    </section>
  );
};
