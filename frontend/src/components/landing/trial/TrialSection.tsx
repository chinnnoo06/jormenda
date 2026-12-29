import { LeadForm } from '@/components/landing/forms/LeadForm';
import { Checks } from '@/components/landing/ui/Checks';
import { H2, LEAD, TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { TRIAL } from '@/utils/data/landing/pricing';

/** Cierre de las páginas interiores: la prueba se pide aquí mismo, sin salir de la página. */
export function TrialSection({ title = `Pruébalo ${TRIAL.days} días con tu equipo`, text = 'Crea tu cuenta y empieza con todas las funciones.' }: { title?: string; text?: string }) {
  return (
    <section id="prueba" className="landing-shell mt-96 scroll-mt-100 md:mt-200">
      <div className={cn('grid items-center gap-36 lg:grid-cols-[1fr_minmax(0,calc(62*var(--landing-rem)))] lg:gap-90', TABLET)}>
        <div>
          <h2 className={cn(H2, 'md:max-lg:text-[calc(4.4*var(--landing-rem))]')}>{title}</h2>
          <p className={cn(LEAD, 'mt-16 mb-28 max-w-560 md:mt-24 md:mb-40')}>{text}</p>
          <Checks items={['Sin tarjeta', 'Todas las funciones', `${TRIAL.readOnlyDays} días más para exportar tus registros`]} />
        </div>
        <LeadForm kind="prueba" />
      </div>
    </section>
  );
}
