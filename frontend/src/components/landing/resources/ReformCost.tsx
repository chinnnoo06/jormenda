import { useState } from 'react';
import { CALC_INPUT } from '@/components/landing/resources/styles';
import { TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { WEEK } from '@/utils/data/landing/law';
import { overtime } from '@/utils/landing/law';
import { clampNumber } from '@/utils/landing/numbers';
import { pesos } from '@/utils/landing/pricing';

const LABEL = 'block text-[calc(1.6*var(--landing-rem))]/[1.3] font-semibold md:text-[calc(1.8*var(--landing-rem))]/[1.3]';

const SHIFT = 8;

const WEEKS = 52;

/** Lo que cuestan las horas extra si el turno de hoy no cambia mientras la semana legal baja. */
export function ReformCost() {
  const [people, setPeople] = useState('10');
  const [worked, setWorked] = useState('48');
  const [daily, setDaily] = useState('500');
  const [year, setYear] = useState(2027);
  const n = Math.floor(clampNumber(people, 9999));
  const years = WEEK.map((w) => {
    const r = overtime(w.year, clampNumber(worked, 84), clampNumber(daily, 100000), SHIFT);
    return { ...w, ...r, week: r.pay * n };
  });
  const top = Math.max(1, ...years.map((y) => y.week));
  const now = years.find((y) => y.year === year)!;
  const over = now.double + now.triple;
  return (
    <div className={cn('grid gap-16 lg:grid-cols-[5fr_8fr] lg:gap-24', TABLET)}>
      <div className="flex flex-col gap-22 rounded-landing-card-sm bg-white p-22 py-32 md:rounded-landing-card md:p-44">
        <label className={LABEL}>Personas con ese turno<input id="costo-personas" type="number" inputMode="numeric" min={0} max={9999} value={people} onChange={(e) => setPeople(e.target.value)} className={CALC_INPUT} /></label>
        <label className={LABEL}>Horas que trabajan por semana<input id="costo-horas" type="number" inputMode="decimal" min={0} max={84} value={worked} onChange={(e) => setWorked(e.target.value)} className={CALC_INPUT} /></label>
        <label className={LABEL}>Salario diario de cada una, en pesos<input id="costo-salario" type="number" inputMode="decimal" min={0} value={daily} onChange={(e) => setDaily(e.target.value)} className={CALC_INPUT} /></label>
      </div>
      <div data-cost className="flex flex-col justify-between gap-34 rounded-landing-card-sm bg-landing-ink p-22 py-34 text-white md:rounded-landing-card md:p-44">
        <div aria-live="polite">
          <p className="text-[calc(1.7*var(--landing-rem))]/[1.3] font-medium text-white/80 md:text-[calc(1.9*var(--landing-rem))]/[1.3]">Horas extra en {year}, si no ajustas el turno</p>
          <p className="mt-10 text-[length:min(calc(4.8*var(--landing-rem)),13vw)]/none font-semibold tracking-[-0.03em] md:text-[calc(6.8*var(--landing-rem))]/none">{pesos(Math.round(now.week * WEEKS))}<span className="text-[0.36em] font-medium tracking-normal"> al año</span></p>
          <p className="mt-14 text-[calc(1.6*var(--landing-rem))]/[1.4] text-white/80 md:text-[calc(1.8*var(--landing-rem))]/[1.4]">{over ? `${pesos(Math.round(now.week))} a la semana: ${over} h extra por persona sobre el límite de ${now.limit} h.` : `Con ese turno no pasas del límite de ${now.limit} h.`}</p>
          {now.illegal && <p className="mt-14 rounded-[calc(1.4*var(--landing-rem))] bg-white p-18 text-[calc(1.5*var(--landing-rem))]/[1.4] font-medium text-landing-ink md:text-[calc(1.7*var(--landing-rem))]/[1.4]">Son más horas extra de las que la ley permite en una semana. Ese turno se tiene que ajustar.</p>}
        </div>
        <fieldset>
          <legend className="sr-only">Año</legend>
          <div className="grid h-210 grid-cols-5 items-end gap-6 md:h-280 md:gap-14">
            {years.map((y) => (
              <label key={y.year} className="group relative flex h-full cursor-pointer flex-col justify-end text-center">
                <input type="radio" name="costo-anio" value={y.year} checked={year === y.year} onChange={() => setYear(y.year)} className="peer sr-only" />
                <span aria-hidden="true" style={{ height: `${Math.max(3, (y.week / top) * 74)}%` }} className="rounded-[calc(0.8*var(--landing-rem))] bg-white/25 transition-[height,background-color] duration-500 group-landing-hover:bg-white/40 peer-checked:bg-landing-brand md:rounded-[calc(1.4*var(--landing-rem))]" />
                <span className="mt-10 rounded-full py-6 text-[calc(1.4*var(--landing-rem))]/none font-semibold peer-checked:bg-white peer-checked:text-landing-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white md:mt-14 md:py-9 md:text-[calc(1.7*var(--landing-rem))]/none">{y.year}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
