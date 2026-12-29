import { LeadForm } from '@/components/landing/forms/LeadForm';
import { ArtCards } from '@/components/landing/sections/ArtCards';
import { Faq } from '@/components/landing/sections/Faq';
import { FormClosing } from '@/components/landing/trial/FormClosing';
import { PreviewNotice } from '@/components/landing/trial/PreviewNotice';
import { Checks } from '@/components/landing/ui/Checks';
import { Photo } from '@/components/landing/ui/Photo';
import { H2, TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { ADVICE_CARDS, ADVICE_FAQ, ADVICE_STEPS } from '@/utils/data/landing/advice';
import { MAX_LISTED } from '@/utils/data/landing/pricing';

// `/asesoria`
export function AdvicePage() {
  return (
    <>
      <section className="landing-shell mt-30 md:mt-40">
        <PreviewNotice>Este formulario es una muestra: tus datos no se guardan ni se envían.</PreviewNotice>
        <div className={cn('mx-auto mt-30 grid md:mt-40 max-w-1400 items-start gap-40 lg:grid-cols-[1fr_minmax(0,calc(60*var(--landing-rem)))] lg:gap-90', TABLET)}>
          <div className="lg:pt-30">
            <p className="text-[calc(1.6*var(--landing-rem))]/[1.3] font-medium text-landing-brand md:text-[calc(1.8*var(--landing-rem))]/[1.3]">Asesoría y cotizaciones</p>
            <h1 className="mt-14 text-[length:min(calc(4.6*var(--landing-rem)),12vw)]/[1.03] font-semibold tracking-[-0.025em] text-balance md:mt-20 md:text-[calc(7.6*var(--landing-rem))]/[1]">Cuéntanos de tu empresa <span className="text-landing-brand">y te orientamos</span></h1>
            <p className="mt-18 mb-26 max-w-560 text-[calc(1.7*var(--landing-rem))]/[1.4] text-landing-mute-strong md:mt-28 md:mb-36 md:text-[calc(2.1*var(--landing-rem))]/[1.4]">Para saber qué te pide la ley, cómo organizar tus turnos o cuánto costaría con más de {MAX_LISTED} personas.</p>
            <Checks items={['Sin costo y sin compromiso', 'Según tu giro y tus turnos', 'Precio por escrito para tu empresa']} />
            <div className="relative mt-50 aspect-[16/10] max-w-620 overflow-hidden rounded-[calc(2.4*var(--landing-rem))] max-lg:hidden"><Photo name="oficina-dos" alt="Dos personas revisando una computadora portátil" sizes="620px" /></div>
          </div>
          <LeadForm kind="asesoria" />
        </div>
      </section>
      <section className="landing-shell mt-96 md:mt-180">
        <h2 className={cn(H2, 'mb-40 md:mb-80')}>Qué pasa después</h2>
        <ol className={cn('grid gap-30 md:grid-cols-3 lg:gap-40', TABLET)}>
          {ADVICE_STEPS.map(([title, text], i) => (
            <li key={title} className="border-t-3 border-landing-brand pt-20 md:pt-28">
              <p className="text-[calc(1.6*var(--landing-rem))]/[1.3] font-semibold text-landing-brand md:text-[calc(1.8*var(--landing-rem))]/[1.3]">Paso {i + 1}</p>
              <h3 className="mt-10 text-[calc(2.2*var(--landing-rem))]/[1.2] font-semibold md:text-[calc(2.6*var(--landing-rem))]/[1.2]">{title}</h3>
              <p className="mt-10 text-[calc(1.7*var(--landing-rem))]/[1.4] text-landing-mute-strong md:text-[calc(1.9*var(--landing-rem))]/[1.4]">{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <ArtCards
        title="En qué te podemos ayudar"
        items={ADVICE_CARDS}
      />
      <Faq
        title="Antes de escribirnos"
        items={ADVICE_FAQ}
      />
      <FormClosing title="Empecemos por tu caso" text="Dinos cuántos son y cómo trabajan." cta="Pedir asesoría" />
    </>
  );
}
