import { ReformCost } from '@/components/landing/resources/ReformCost';
import { Board } from '@/components/landing/sections/Board';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { Rows } from '@/components/landing/sections/Rows';
import { Split } from '@/components/landing/sections/Split';
import { TrialSection } from '@/components/landing/trial/TrialSection';
import { H2, LANDING_SHELL, LEAD } from '@/components/landing/ui/styles';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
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
      <section id="costo" className={cn(LANDING_SHELL, 'mt-24 scroll-mt-22.5 md:mt-45')}>
        <h2 className={cn(H2, 'max-w-275')}>¿Cuánto te cuesta no mover el turno?</h2>
        <p className={cn(LEAD, 'mt-3.5 mb-7.5 max-w-215 md:mt-5.5 md:mb-12.5')}>Escribe el turno que tienes hoy y toca cada año.</p>
        <ReformCost />
        <p className={cn('mt-5 max-w-275 text-[15px]/[1.45] text-secondary md:text-[16px]/[1.45]')}>Es una estimación para jornada diurna de 8 horas y 52 semanas, antes de impuestos y sin primas ni días festivos. El sueldo no puede bajar por la reducción de la jornada. {SOURCE_LFT} Consulta tu caso con tu contador o abogado.</p>
      </section>
      <section id="pago" className={cn(LANDING_SHELL, 'mt-24 scroll-mt-22.5 md:mt-45')}>
        <h2 className={cn(H2, 'mb-9 md:mb-15')}>Cómo se pagan</h2>
        <ul className={cn('grid gap-4 lg:grid-cols-3 lg:gap-6')}>
          {OVERTIME_PAY.map((p, i) => (
            <li key={p.title} className={cn('flex min-h-70 flex-col justify-between gap-10 rounded-landing-card-sm p-6.5 md:rounded-landing-card md:p-10 lg:min-h-100', i === 1 ? 'bg-brand text-on-brand' : 'bg-card')}>
              <span className={cn('text-[70px]/none font-semibold tracking-[-0.04em] md:text-[100px]/none', i !== 1 && 'text-brand')}>{p.mark}</span>
              <div>
                <h3 className="text-[22px]/[1.2] font-semibold md:text-[26px]/[1.2]">{p.title}</h3>
                <p className={cn('mt-2.5 text-[16px]/[1.45] md:text-[18px]/[1.45]', i !== 1 && 'text-secondary')}>{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={cn('mt-5 text-[15px]/[1.45] text-secondary md:text-[16px]/[1.45]')}>Artículos 66 y 68 de la Ley Federal del Trabajo y transitorio cuarto. {SOURCE_LFT} ¿Solo quieres la cuenta de una semana? <UnderlineLink href="/recursos/calculadora-horas-extra">Usa la calculadora</UnderlineLink></p>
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
