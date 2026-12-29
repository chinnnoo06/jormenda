import { useState } from 'react';
import { CALC_INPUT } from '@/components/landing/resources/styles';
import { TABLET } from '@/components/landing/ui/styles';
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
    <div className={cn('grid gap-16 lg:grid-cols-[7fr_6fr] lg:gap-24', TABLET)}>
      <div className="rounded-landing-card-sm bg-white p-22 py-32 md:rounded-landing-card md:p-50">
        <fieldset>
          <legend className="text-[calc(1.6*var(--landing-rem))]/[1.3] font-semibold md:text-[calc(1.8*var(--landing-rem))]/[1.3]">Año</legend>
          <div className="mt-10 grid grid-cols-5 gap-6 md:gap-10">
            {WEEK.map((w) => (
              <label key={w.year} className="flex h-52 cursor-pointer items-center justify-center rounded-full bg-landing-canvas text-[calc(1.5*var(--landing-rem))] font-semibold transition-colors has-checked:bg-landing-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-landing-brand md:text-[calc(1.8*var(--landing-rem))]">
                <input type="radio" name="anio" value={w.year} checked={year === w.year} onChange={() => setYear(w.year)} className="sr-only" />{w.year}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="mt-26 block text-[calc(1.6*var(--landing-rem))]/[1.3] font-semibold md:text-[calc(1.8*var(--landing-rem))]/[1.3]">Horas trabajadas en la semana<input id="horas" type="number" inputMode="decimal" min={0} max={168} value={worked} onChange={(e) => setWorked(e.target.value)} className={CALC_INPUT} /></label>
        <div className="mt-22 grid items-end gap-22 min-[480px]:grid-cols-2">
          <label className="block text-[calc(1.6*var(--landing-rem))]/[1.3] font-semibold md:text-[calc(1.8*var(--landing-rem))]/[1.3]">Salario diario, en pesos<input id="salario" type="number" inputMode="decimal" min={0} value={daily} onChange={(e) => setDaily(e.target.value)} className={CALC_INPUT} /></label>
          <label className="block text-[calc(1.6*var(--landing-rem))]/[1.3] font-semibold md:text-[calc(1.8*var(--landing-rem))]/[1.3]">Horas de su jornada diaria<input id="jornada-diaria" type="number" inputMode="decimal" min={1} max={12} value={shift} onChange={(e) => setShift(e.target.value)} className={CALC_INPUT} /></label>
        </div>
      </div>
      <div data-overtime aria-live="polite" className="flex flex-col justify-between gap-30 rounded-landing-card-sm bg-landing-brand p-26 py-36 text-white md:rounded-landing-card md:p-50">
        <div>
          <p className="text-[calc(1.7*var(--landing-rem))]/[1.3] font-medium md:text-[calc(2*var(--landing-rem))]/[1.3]">Horas extra a pagar esta semana</p>
          <p className="mt-10 text-[length:min(calc(5.6*var(--landing-rem)),15vw)]/none font-semibold tracking-[-0.03em] md:text-[calc(7.6*var(--landing-rem))]/none">{pesos(Math.round(r.pay))}</p>
        </div>
        {r.illegal && <p className="rounded-[calc(1.4*var(--landing-rem))] bg-white p-18 text-[calc(1.5*var(--landing-rem))]/[1.4] font-medium text-landing-ink md:text-[calc(1.7*var(--landing-rem))]/[1.4]">Son más horas extra de las que la ley permite en una semana. Se pagan, pero hay que ajustar el turno.</p>}
        <dl className="text-[calc(1.6*var(--landing-rem))]/[1.3] md:text-[calc(1.8*var(--landing-rem))]/[1.3]">
          {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-16 border-t border-white/30 py-14"><dt>{k}</dt><dd className="font-semibold whitespace-nowrap">{v}</dd></div>)}
        </dl>
      </div>
    </div>
  );
}
