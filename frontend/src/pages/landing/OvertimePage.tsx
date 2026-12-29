import { ReformCost } from '@/components/landing/resources/ReformCost';
import { Board } from '@/components/landing/sections/Board';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { Rows } from '@/components/landing/sections/Rows';
import { Split } from '@/components/landing/sections/Split';
import { TrialSection } from '@/components/landing/trial/TrialSection';
import { H2, LEAD, TABLET } from '@/components/landing/ui/styles';
import { UnderlineLink } from '@/components/landing/ui/UnderlineLink';
import { cn } from '@/utils/cn';
import { SOURCE_LFT } from '@/utils/data/landing/law';
import { OVERTIME_FAQ, OVERTIME_PAY, OVERTIME_ROWS } from '@/utils/data/landing/overtimePage';
import { TRIAL_CTA } from '@/utils/data/landing/pricing';

// `/horas-extra`
export function OvertimePage() {
  return (
    <>
      <CenterHero eyebrow="Horas extra" title="Sabes cuántas son" mark="antes de pagarlas" text="La semana legal baja cada año. El mismo turno de hoy va a generar más horas extra. Jormenda las suma por persona mientras todavía puedes ajustar." cta={[TRIAL_CTA, '#prueba']} more={['Calcular mi caso', '#costo']}>
        <Board pieces={['hours', 'extra', 'totals']} />
      </CenterHero>
      <Lit>Un turno de 48 horas era normal en 2026. En 2027 ya son dos horas extra por persona, cada semana.</Lit>
      <section id="costo" className="landing-shell mt-96 scroll-mt-90 md:mt-180">
        <h2 className={cn(H2, 'max-w-1100')}>¿Cuánto te cuesta no mover el turno?</h2>
        <p className={cn(LEAD, 'mt-14 mb-30 max-w-860 md:mt-22 md:mb-50')}>Escribe el turno que tienes hoy y toca cada año.</p>
        <ReformCost />
        <p className={cn('mt-20 max-w-1100 text-[calc(1.5*var(--landing-rem))]/[1.45] text-landing-mute-strong md:text-[calc(1.6*var(--landing-rem))]/[1.45]', TABLET)}>Es una estimación para jornada diurna de 8 horas y 52 semanas, antes de impuestos y sin primas ni días festivos. El sueldo no puede bajar por la reducción de la jornada. {SOURCE_LFT} Consulta tu caso con tu contador o abogado.</p>
      </section>
      <section id="pago" className="landing-shell mt-96 scroll-mt-90 md:mt-180">
        <h2 className={cn(H2, 'mb-36 md:mb-60')}>Cómo se pagan</h2>
        <ul className={cn('grid gap-16 lg:grid-cols-3 lg:gap-24', TABLET)}>
          {OVERTIME_PAY.map((p, i) => (
            <li key={p.title} className={cn('flex min-h-280 flex-col justify-between gap-40 rounded-landing-card-sm p-26 md:rounded-landing-card md:p-40 lg:min-h-400', i === 1 ? 'bg-landing-brand text-white' : 'bg-white')}>
              <span className={cn('text-[calc(7*var(--landing-rem))]/none font-semibold tracking-[-0.04em] md:text-[calc(10*var(--landing-rem))]/none', i !== 1 && 'text-landing-brand')}>{p.mark}</span>
              <div>
                <h3 className="text-[calc(2.2*var(--landing-rem))]/[1.2] font-semibold md:text-[calc(2.6*var(--landing-rem))]/[1.2]">{p.title}</h3>
                <p className={cn('mt-10 text-[calc(1.6*var(--landing-rem))]/[1.45] md:text-[calc(1.8*var(--landing-rem))]/[1.45]', i !== 1 && 'text-landing-mute-strong')}>{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={cn('mt-20 text-[calc(1.5*var(--landing-rem))]/[1.45] text-landing-mute-strong md:text-[calc(1.6*var(--landing-rem))]/[1.45]', TABLET)}>Artículos 66 y 68 de la Ley Federal del Trabajo y transitorio cuarto. {SOURCE_LFT} ¿Solo quieres la cuenta de una semana? <UnderlineLink href="/recursos/calculadora-horas-extra">Usa la calculadora</UnderlineLink></p>
      </section>
      <Split photo="cocinero" alt="Cocinero preparando comida" art="extra" title="Ves quién va cerca del límite" text="Las horas de la semana se suman solas con cada entrada y cada salida. Si alguien va justo, cambias el turno a tiempo." points={['Horas ordinarias y extra por persona', 'El límite cambia con el año', 'La persona ve las mismas horas que tú']} cta={['Cómo funciona', '/como-funciona']} />
      <Rows
        title="Y también se pagan aparte"
        items={OVERTIME_ROWS}
        note="Artículos 71, 73 y 75 de la Ley Federal del Trabajo. La calculadora no incluye estos pagos."
      />
      <Faq
        title="Dudas de horas extra"
        items={OVERTIME_FAQ}
      />
      <TrialSection />
    </>
  );
}
