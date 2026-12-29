import { LeadForm } from '@/components/landing/forms/LeadForm';
import { ArtCards } from '@/components/landing/sections/ArtCards';
import { Faq } from '@/components/landing/sections/Faq';
import { FormClosing } from '@/components/landing/trial/FormClosing';
import { PreviewNotice } from '@/components/landing/trial/PreviewNotice';
import { Checks } from '@/components/landing/ui/Checks';
import { Photo } from '@/components/landing/ui/Photo';
import { H2, TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { TRIAL } from '@/utils/data/landing/pricing';
import { TRIAL_FAQ, TRIAL_INCLUDES, TRIAL_POINTS, TRIAL_STEPS } from '@/utils/data/landing/trial';

// `/empezar`
export function StartTrialPage() {
  return (
    <>
      <section className="landing-shell mt-96 md:mt-160">
        <PreviewNotice>Esta pantalla todavía no crea cuentas: tus datos no se guardan ni se envían.</PreviewNotice>
        <div className={cn('mt-20 grid gap-20 lg:grid-cols-[1fr_minmax(0,calc(62*var(--landing-rem)))] lg:gap-30', TABLET)}>
          <div className="relative flex min-h-540 flex-col justify-end gap-24 overflow-hidden rounded-landing-card-sm bg-landing-ink p-24 py-34 text-white md:min-h-700 md:gap-34 md:rounded-landing-card md:p-60">
            <Photo name="celular-sonrisa" alt="Mujer sonriendo mientras usa su celular" eager sizes="(max-width: 1023px) 100vw, 60vw" />
            <div className="absolute inset-0 bg-linear-to-t from-landing-ink/90 from-15% via-landing-ink/45 via-45% to-transparent to-70%" />
            <h1 className="relative max-w-720 text-[length:min(calc(4.4*var(--landing-rem)),11.6vw)]/[1.03] font-semibold tracking-[-0.025em] text-balance md:text-[calc(7.2*var(--landing-rem))]/[1]">Prueba Jormenda {TRIAL.days} días gratis</h1>
            <div className="relative"><Checks light items={TRIAL_POINTS} /></div>
          </div>
          <LeadForm kind="prueba" />
        </div>
      </section>
      <section className="landing-shell mt-96 md:mt-180">
        <h2 className={cn(H2, 'mb-40 md:mb-80')}>Así van tus {TRIAL.days} días</h2>
        <ol className={cn('grid gap-30 md:grid-cols-2 lg:grid-cols-4 lg:gap-40', TABLET)}>
          {TRIAL_STEPS.map(({ when, title, text }) => (
            <li key={when} className="border-t-3 border-landing-brand pt-20 md:pt-28">
              <p className="text-[calc(1.6*var(--landing-rem))]/[1.3] font-semibold text-landing-brand md:text-[calc(1.8*var(--landing-rem))]/[1.3]">{when}</p>
              <h3 className="mt-10 text-[calc(2.2*var(--landing-rem))]/[1.2] font-semibold md:text-[calc(2.6*var(--landing-rem))]/[1.2]">{title}</h3>
              <p className="mt-10 text-[calc(1.7*var(--landing-rem))]/[1.4] text-landing-mute-strong md:text-[calc(1.9*var(--landing-rem))]/[1.4]">{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <ArtCards
        title="Todo incluido desde el primer día"
        items={TRIAL_INCLUDES}
      />
      <Faq
        title="Antes de empezar"
        items={TRIAL_FAQ}
      />
      <FormClosing title="Una quincena basta para saberlo" text="Sin tarjeta y con todas las funciones." cta="Empezar mi prueba" />
    </>
  );
}
