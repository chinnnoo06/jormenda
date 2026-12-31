import { useState } from 'react';
import { CALC_INPUT } from '@/components/landing/resources/styles';
import { cn } from '@/utils/cn';
import { WEEK } from '@/utils/data/landing/law';
import { overtime } from '@/utils/landing/law';
import { clampNumber } from '@/utils/landing/numbers';
import { pesos } from '@/utils/landing/pricing';

export function OvertimeCalculator() {
  const [year, setYear] = useState(2027);
  const [worked, setWorked] = useState('52');
  const [daily, setDaily] = useState('500');
  const [shift, setShift] = useState('8');
  const r = overtime(year, clampNumber(worked, 168), clampNumber(daily, 100000), clampNumber(shift, 12));
  const rows = [['Límite de la semana', `${r.limit} h`], ['Horas dobles', `${r.double} h`], ['Horas triples', `${r.triple} h`], ['Valor de una hora normal', `$${r.hour.toFixed(2)}`]];
  return (
    <div className={cn('grid gap-4 lg:grid-cols-[7fr_6fr] lg:gap-6')}>
      <div className="rounded-landing-card-sm bg-card p-5.5 py-8 md:rounded-landing-card md:p-12.5">
        <fieldset>
          <legend className="text-[16px]/[1.3] font-semibold md:text-[18px]/[1.3]">Año</legend>
          <div className="mt-2.5 grid grid-cols-5 gap-1.5 md:gap-2.5">
            {WEEK.map((w) => (
              <label key={w.year} className="flex h-13 cursor-pointer items-center justify-center rounded-full bg-page text-[15px] font-semibold transition-colors has-checked:bg-main has-checked:text-on-brand has-focus-visible:outline-2 has-focus-visible:outline-brand md:text-[18px]">
                <input type="radio" name="anio" value={w.year} checked={year === w.year} onChange={() => setYear(w.year)} className="sr-only" />{w.year}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="mt-6.5 block text-[16px]/[1.3] font-semibold md:text-[18px]/[1.3]">Horas trabajadas en la semana<input id="horas" type="number" inputMode="decimal" min={0} max={168} value={worked} onChange={(e) => setWorked(e.target.value)} className={CALC_INPUT} /></label>
        <div className="mt-5.5 grid items-end gap-5.5 min-[480px]:grid-cols-2">
          <label className="block text-[16px]/[1.3] font-semibold md:text-[18px]/[1.3]">Salario diario, en pesos<input id="salario" type="number" inputMode="decimal" min={0} value={daily} onChange={(e) => setDaily(e.target.value)} className={CALC_INPUT} /></label>
          <label className="block text-[16px]/[1.3] font-semibold md:text-[18px]/[1.3]">Horas de su jornada diaria<input id="jornada-diaria" type="number" inputMode="decimal" min={1} max={12} value={shift} onChange={(e) => setShift(e.target.value)} className={CALC_INPUT} /></label>
        </div>
      </div>
      <div data-overtime aria-live="polite" className="flex flex-col justify-between gap-7.5 rounded-landing-card-sm bg-brand p-6.5 py-9 text-on-brand md:rounded-landing-card md:p-12.5">
        <div>
          <p className="text-[17px]/[1.3] font-medium md:text-[20px]/[1.3]">Horas extra a pagar esta semana</p>
          <p className="mt-2.5 text-[length:min(56px,15vw)]/none font-semibold tracking-[-0.03em] md:text-[76px]/none">{pesos(Math.round(r.pay))}</p>
        </div>
        {r.illegal && <p className="rounded-[14px] bg-card p-4.5 text-[15px]/[1.4] font-medium text-main md:text-[17px]/[1.4]">Son más horas extra de las que la ley permite en una semana. Se pagan, pero hay que ajustar el turno.</p>}
        <dl className="text-[16px]/[1.3] md:text-[18px]/[1.3]">
          {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-t border-on-brand/30 py-3.5"><dt>{k}</dt><dd className="font-semibold whitespace-nowrap">{v}</dd></div>)}
        </dl>
      </div>
    </div>
  );
}
