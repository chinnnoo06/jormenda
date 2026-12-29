import { useState } from 'react';
import { BillingToggle } from '@/components/landing/pricing/BillingToggle';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { H2, PILL, TABLET } from '@/components/landing/ui/styles';
import type { TBilling } from '@/types/landing/pricing';
import { cn } from '@/utils/cn';
import { IVA, MAX_LISTED, TRIAL_CTA } from '@/utils/data/landing/pricing';
import { PEOPLE_START, PEOPLE_STOPS } from '@/utils/data/landing/pricingPage';
import { breakdown, charge, clampPeople, monthly, orderQuery, perMonth, persons, pesos, planFor } from '@/utils/landing/pricing';

export function PricingCalculator({ billing, setBilling }: { billing: TBilling; setBilling: (b: TBilling) => void }) {
  const [raw, setRaw] = useState(String(PEOPLE_START));
  const people = clampPeople(raw);
  const price = charge(people, billing);
  const lines = breakdown(people);
  const found = PEOPLE_STOPS.findIndex((s) => s >= people);
  const stop = found < 0 ? PEOPLE_STOPS.length - 1 : found;
  return (
    <section id="calculadora" className="landing-shell mt-96 md:mt-200">
      <div className={cn('grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24', TABLET)}>
        <div className="rounded-landing-card-sm bg-white p-24 py-40 md:rounded-landing-card md:p-70">
          <h2 className={H2}>¿Cuánto pagarías tú?</h2>
          <label htmlFor="personas" className="mt-14 block text-[calc(1.8*var(--landing-rem))]/[1.4] font-medium text-landing-mute-strong md:text-[calc(2.2*var(--landing-rem))]/[1.4]">¿Cuántas personas registran su jornada?</label>
          <input
            id="personas"
            type="number"
            inputMode="numeric"
            min={1}
            max={9999}
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            onBlur={() => setRaw(String(people))}
            className="mt-30 h-90 w-full rounded-[calc(2*var(--landing-rem))] bg-landing-canvas px-24 text-[calc(4.6*var(--landing-rem))]/none font-semibold tracking-[-0.02em] [appearance:textfield] md:mt-50 md:h-120 md:px-34 md:text-[calc(6.4*var(--landing-rem))]/none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <input
            type="range"
            aria-label="Número de personas"
            aria-valuetext={persons(people)}
            min={0}
            max={PEOPLE_STOPS.length - 1}
            value={stop}
            onChange={(e) => setRaw(String(PEOPLE_STOPS[Number(e.target.value)]))}
            className="mt-30 h-28 w-full cursor-pointer accent-landing-brand md:mt-44"
          />
          <div aria-hidden="true" className="mt-8 flex justify-between text-[calc(1.4*var(--landing-rem))] font-medium text-landing-mute-strong md:text-[calc(1.6*var(--landing-rem))]"><span>{PEOPLE_STOPS[0]}</span><span>Más de {MAX_LISTED}</span></div>
          {lines && (
            <dl data-breakdown className="mt-30 border-t border-landing-line pt-10 text-[calc(1.5*var(--landing-rem))]/[1.35] md:mt-44 md:text-[calc(1.8*var(--landing-rem))]/[1.35]">
              {lines.map((l) => (
                <div key={l.label} className="flex justify-between gap-12 py-8"><dt className="text-landing-mute-strong">{l.label} <span className="whitespace-nowrap">({l.detail})</span></dt><dd className="font-semibold tabular-nums">{pesos(l.amount)}</dd></div>
              ))}
              <div className="flex justify-between gap-12 border-t border-landing-line pt-14 font-semibold"><dt>Total al mes, sin IVA</dt><dd className="tabular-nums">{pesos(monthly(people)!)}</dd></div>
            </dl>
          )}
        </div>
        <div className="flex flex-col justify-between gap-40 rounded-landing-card-sm bg-landing-brand p-24 py-40 text-white md:rounded-landing-card md:p-70">
          <div>
            <BillingToggle value={billing} onChange={setBilling} className="mb-34 md:mb-60" />
            <div aria-live="polite" data-quote>
              <p className="text-[calc(1.8*var(--landing-rem))]/[1.4] font-medium md:text-[calc(2.2*var(--landing-rem))]/[1.4]">{price === null ? `Más de ${MAX_LISTED} personas` : `Paquete ${planFor(people).name}`}</p>
              <p className="mt-20 text-[calc(5.6*var(--landing-rem))]/none font-semibold tracking-[-0.02em] md:mt-34 md:text-[calc(10*var(--landing-rem))]/none">{price === null ? 'A la medida' : pesos(perMonth(people, billing))}</p>
              <p className="mt-16 text-[calc(1.7*var(--landing-rem))]/[1.4] font-medium md:text-[calc(2.1*var(--landing-rem))]/[1.4]">{price === null ? 'Cuéntanos de tu empresa y te cotizamos.' : `al mes + IVA, para ${persons(people)}`}</p>
              {price !== null && <p className="mt-6 text-[calc(1.6*var(--landing-rem))]/[1.4] md:text-[calc(1.9*var(--landing-rem))]/[1.4]">{billing === 'anual' && <strong data-annual className="block font-semibold">Un pago de {pesos(price)} al año. Ahorras {pesos(monthly(people)! * 12 - price)}.</strong>}{pesos(price + Math.round(price * IVA))} {billing === 'anual' ? 'al año' : 'al mes'} con IVA incluido</p>}
            </div>
          </div>
          <div className="flex flex-col gap-16">
            {price === null ? (
              <SiteLink href={`/asesoria?motivo=cotizacion&personas=${people}`} className={cn(PILL, 'bg-white text-landing-ink landing-hover:bg-landing-ink landing-hover:text-white')}>Pedir cotización</SiteLink>
            ) : (
              <SiteLink href={`/empezar${orderQuery({ people, billing })}`} className={cn(PILL, 'bg-white text-landing-ink landing-hover:bg-landing-ink landing-hover:text-white')}>{TRIAL_CTA}</SiteLink>
            )}
          </div>
        </div>
      </div>
      <p className={cn('mt-18 text-[calc(1.3*var(--landing-rem))]/[1.5] text-landing-mute-strong md:text-[calc(1.5*var(--landing-rem))]', TABLET)}>Precios en pesos mexicanos. Cada tramo se cobra solo a las personas que caen en él.</p>
    </section>
  );
}
