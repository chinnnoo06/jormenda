import { Link } from 'react-router';
import { useState } from 'react';
import { BillingToggle } from '@/components/landing/pricing/BillingToggle';
import { H2, LANDING_SHELL, PILL } from '@/components/landing/ui/styles';
import type { TBilling } from '@/types/landing/pricing';
import { cn } from '@/utils/cn';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { IVA, MAX_LISTED, TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';
import { PEOPLE_START, PEOPLE_STOPS } from '@/utils/data/landing/pricingPage';
import { breakdown, charge, clampPeople, monthly, perMonth, persons, pesos, planFor } from '@/utils/landing/pricing';

export function PricingCalculator({ billing, setBilling }: { billing: TBilling; setBilling: (b: TBilling) => void }) {
  const [raw, setRaw] = useState(String(PEOPLE_START));
  const people = clampPeople(raw);
  const price = charge(people, billing);
  const lines = breakdown(people);
  const found = PEOPLE_STOPS.findIndex((s) => s >= people);
  const stop = found < 0 ? PEOPLE_STOPS.length - 1 : found;
  return (
    <section id="calculadora" className={cn(LANDING_SHELL, 'mt-24 md:mt-50')}>
      <div className={cn('grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6')}>
        <div className="rounded-landing-card-sm bg-card p-6 py-10 md:rounded-landing-card md:p-17.5">
          <h2 className={H2}>¿Cuánto pagarías tú?</h2>
          <label htmlFor="personas" className="mt-3.5 block text-[18px]/[1.4] font-medium text-secondary md:text-[22px]/[1.4]">¿Cuántas personas registran su jornada?</label>
          <input
            id="personas"
            type="number"
            inputMode="numeric"
            min={1}
            max={9999}
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            onBlur={() => setRaw(String(people))}
            className="mt-7.5 h-22.5 w-full rounded-[20px] bg-page px-6 text-[46px]/none font-semibold tracking-[-0.02em] [appearance:textfield] md:mt-12.5 md:h-30 md:px-8.5 md:text-[64px]/none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <input
            type="range"
            aria-label="Número de personas"
            aria-valuetext={persons(people)}
            min={0}
            max={PEOPLE_STOPS.length - 1}
            value={stop}
            onChange={(e) => setRaw(String(PEOPLE_STOPS[Number(e.target.value)]))}
            className="mt-7.5 h-7 w-full cursor-pointer accent-brand md:mt-11"
          />
          <div aria-hidden="true" className="mt-2 flex justify-between text-[14px] font-medium text-secondary md:text-[16px]"><span>{PEOPLE_STOPS[0]}</span><span>Más de {MAX_LISTED}</span></div>
          {lines && (
            <dl data-breakdown className="mt-7.5 border-t border-line pt-2.5 text-[15px]/[1.35] md:mt-11 md:text-[18px]/[1.35]">
              {lines.map((l) => (
                <div key={l.label} className="flex justify-between gap-3 py-2"><dt className="text-secondary">{l.label} <span className="whitespace-nowrap">({l.detail})</span></dt><dd className="font-semibold tabular-nums">{pesos(l.amount)}</dd></div>
              ))}
              <div className="flex justify-between gap-3 border-t border-line pt-3.5 font-semibold"><dt>Total al mes, sin IVA</dt><dd className="tabular-nums">{pesos(monthly(people)!)}</dd></div>
            </dl>
          )}
        </div>
        <div className="flex flex-col justify-between gap-10 rounded-landing-card-sm bg-brand p-6 py-10 text-on-brand md:rounded-landing-card md:p-17.5">
          <div>
            <BillingToggle value={billing} onChange={setBilling} className="mb-8.5 md:mb-15" />
            <div aria-live="polite" data-quote>
              <p className="text-[18px]/[1.4] font-medium md:text-[22px]/[1.4]">{price === null ? `Más de ${MAX_LISTED} personas` : `Paquete ${planFor(people).name}`}</p>
              <p className="mt-5 text-[56px]/none font-semibold tracking-[-0.02em] md:mt-8.5 md:text-[100px]/none">{price === null ? 'A la medida' : pesos(perMonth(people, billing))}</p>
              <p className="mt-4 text-[17px]/[1.4] font-medium md:text-[21px]/[1.4]">{price === null ? 'Cuéntanos de tu empresa y te cotizamos.' : `al mes + IVA, para ${persons(people)}`}</p>
              {price !== null && <p className="mt-1.5 text-[16px]/[1.4] md:text-[19px]/[1.4]">{billing === 'anual' && <strong data-annual className="block font-semibold">Un pago de {pesos(price)} al año. Ahorras {pesos(monthly(people)! * 12 - price)}.</strong>}{pesos(price + Math.round(price * IVA))} {billing === 'anual' ? 'al año' : 'al mes'} con IVA incluido</p>}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {price === null ? (
              <Link to={`${CONTACT_WHATSAPP.url}?text=${encodeURIComponent(`Hola, quiero una cotización de Jormenda para ${persons(people)}.`)}`} target="_blank" rel="noopener noreferrer" className={cn(PILL, 'bg-card text-main hover:bg-main hover:text-on-brand')}>Pedir cotización</Link>
            ) : (
              <Link to={TRIAL_HREF} target="_blank" rel="noopener noreferrer" className={cn(PILL, 'bg-card text-main hover:bg-main hover:text-on-brand')}>{TRIAL_CTA}</Link>
            )}
          </div>
        </div>
      </div>
      <p className={cn('mt-4.5 text-[13px]/[1.5] text-secondary md:text-[15px]')}>Precios en pesos mexicanos. Cada tramo se cobra solo a las personas que caen en él.</p>
    </section>
  );
}
