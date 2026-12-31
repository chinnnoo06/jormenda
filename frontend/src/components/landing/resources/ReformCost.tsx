import { useState } from 'react';
import { CALC_INPUT } from '@/components/landing/resources/styles';
import { cn } from '@/utils/cn';
import { WEEK } from '@/utils/data/landing/law';
import { overtime } from '@/utils/landing/law';
import { clampNumber } from '@/utils/landing/numbers';
import { pesos } from '@/utils/landing/pricing';

const LABEL = 'block text-[16px]/[1.3] font-semibold md:text-[18px]/[1.3]';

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
    <div className={cn('grid gap-4 lg:grid-cols-[5fr_8fr] lg:gap-6')}>
      <div className="flex flex-col gap-5.5 rounded-landing-card-sm bg-card p-5.5 py-8 md:rounded-landing-card md:p-11">
        <label className={LABEL}>Personas con ese turno<input id="costo-personas" type="number" inputMode="numeric" min={0} max={9999} value={people} onChange={(e) => setPeople(e.target.value)} className={CALC_INPUT} /></label>
        <label className={LABEL}>Horas que trabajan por semana<input id="costo-horas" type="number" inputMode="decimal" min={0} max={84} value={worked} onChange={(e) => setWorked(e.target.value)} className={CALC_INPUT} /></label>
        <label className={LABEL}>Salario diario de cada una, en pesos<input id="costo-salario" type="number" inputMode="decimal" min={0} value={daily} onChange={(e) => setDaily(e.target.value)} className={CALC_INPUT} /></label>
      </div>
      <div data-cost className="flex flex-col justify-between gap-8.5 rounded-landing-card-sm bg-main p-5.5 py-8.5 text-on-brand md:rounded-landing-card md:p-11">
        <div aria-live="polite">
          <p className="text-[17px]/[1.3] font-medium text-on-brand/80 md:text-[19px]/[1.3]">Horas extra en {year}, si no ajustas el turno</p>
          <p className="mt-2.5 text-[length:min(48px,13vw)]/none font-semibold tracking-[-0.03em] md:text-[68px]/none">{pesos(Math.round(now.week * WEEKS))}<span className="text-[0.36em] font-medium tracking-normal"> al año</span></p>
          <p className="mt-3.5 text-[16px]/[1.4] text-on-brand/80 md:text-[18px]/[1.4]">{over ? `${pesos(Math.round(now.week))} a la semana: ${over} h extra por persona sobre el límite de ${now.limit} h.` : `Con ese turno no pasas del límite de ${now.limit} h.`}</p>
          {now.illegal && <p className="mt-3.5 rounded-[14px] bg-card p-4.5 text-[15px]/[1.4] font-medium text-main md:text-[17px]/[1.4]">Son más horas extra de las que la ley permite en una semana. Ese turno se tiene que ajustar.</p>}
        </div>
        <fieldset>
          <legend className="sr-only">Año</legend>
          <div className="grid h-52.5 grid-cols-5 items-end gap-1.5 md:h-70 md:gap-3.5">
            {years.map((y) => (
              <label key={y.year} className="group relative flex h-full cursor-pointer flex-col justify-end text-center">
                <input type="radio" name="costo-anio" value={y.year} checked={year === y.year} onChange={() => setYear(y.year)} className="peer sr-only" />
                <span aria-hidden="true" style={{ height: `${Math.max(3, (y.week / top) * 74)}%` }} className="rounded-[8px] bg-card/25 transition-[height,background-color] duration-500 group-hover:bg-card/40 peer-checked:bg-brand md:rounded-[14px]" />
                <span className="mt-2.5 rounded-full py-1.5 text-[14px]/none font-semibold peer-checked:bg-card peer-checked:text-main peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-on-brand md:mt-3.5 md:py-2.25 md:text-[17px]/none">{y.year}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
