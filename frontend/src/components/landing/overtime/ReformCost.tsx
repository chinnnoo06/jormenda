import { useState } from 'react';
import { HiOutlineExclamationTriangle } from 'react-icons/hi2';
import { FormSection } from '@/components/landing/ui/form/FormSection';
import { Input } from '@/components/landing/ui/form/Input';
import { Label } from '@/components/landing/ui/form/Label';
import { SectionHeader } from '@/components/landing/ui/SectionHeader';
import { SOURCE_LFT, WEEK } from '@/utils/data/landing/law';
import { calculateOvertimeWeek } from '@/utils/landing/overtimeWeek';
import { clampNumber } from '@/utils/landing/numbers';
import { pesos } from '@/utils/landing/pricing';

const WEEKS = 52;

// Seis: el séptimo es el día de descanso, que no entra a la semana (se paga aparte, art. 73).
const DAYS_MAX = 6;

// Lo que cuestan las horas extra de un turno que no cambia mientras el tope de la semana baja cada año. Se calcula día por
// día con la misma regla de la calculadora (y del backend): cada día de más de 8 h ya tiene extra, aunque la semana no llegue al tope.
export const ReformCost = () => {
  const [people, setPeople] = useState('10');
  const [days, setDays] = useState('6');
  const [hoursPerDay, setHoursPerDay] = useState('8');
  const [daily, setDaily] = useState('500');
  const [year, setYear] = useState(2027);

  const count = Math.floor(clampNumber(people, 9999));
  const workDays = Math.floor(clampNumber(days, DAYS_MAX));
  const week = Array.from({ length: 7 }, (_, i) => (i < workDays ? clampNumber(hoursPerDay, 24) : 0));

  const years = WEEK.map((w) => {
    const result = calculateOvertimeWeek(w.year, week, clampNumber(daily, 100000));
    return { year: w.year, result, cost: result.pay * count };
  });
  const top = Math.max(1, ...years.map((y) => y.cost));
  const now = years.find((y) => y.year === year) ?? years[0];
  const extra = now.result.double + now.result.triple;

  return (
    <section id="costo" className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
      <SectionHeader title="¿Cuánto te cuesta no mover el turno?" text="Escribe el turno que tienes hoy y toca cada año." />
      <div className="flex flex-col gap-4 lg:flex-row">
        <form onSubmit={(event) => event.preventDefault()} className="flex min-w-0 flex-col gap-6 rounded-3xl bg-card p-6 lg:w-5/12 lg:p-12">
          <FormSection>
            <div className="flex flex-col gap-2">
              <Label htmlFor="costo-personas">Personas con ese turno</Label>
              <Input id="costo-personas" type="number" inputMode="numeric" min={0} max={9999} value={people} onChange={(event) => setPeople(event.target.value)} className="tabular-nums" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="costo-dias">Días a la semana</Label>
                <Input id="costo-dias" type="number" inputMode="numeric" min={0} max={DAYS_MAX} value={days} onChange={(event) => setDays(event.target.value)} className="tabular-nums" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="costo-horas">Horas cada día</Label>
                <Input id="costo-horas" type="number" inputMode="decimal" min={0} max={24} step={0.5} value={hoursPerDay} onChange={(event) => setHoursPerDay(event.target.value)} className="tabular-nums" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="costo-salario">Salario diario de cada una, en pesos</Label>
              <Input id="costo-salario" type="number" inputMode="decimal" min={0} value={daily} onChange={(event) => setDaily(event.target.value)} className="tabular-nums" />
            </div>
          </FormSection>
        </form>

        <div className="flex min-w-0 flex-col justify-between gap-8 rounded-3xl bg-main p-6 text-on-brand lg:w-7/12 lg:p-12">
          <div aria-live="polite" className="flex flex-col gap-2">
            <p className="text-base font-medium text-on-brand/80 lg:text-lg">Horas extra en {year}, si no ajustas el turno</p>
            <p className="text-5xl font-semibold tracking-tight tabular-nums lg:text-7xl">
              {pesos(Math.round(now.cost * WEEKS))}
              <span className="text-base font-medium tracking-normal lg:text-lg"> al año</span>
            </p>
            <p className="text-sm text-on-brand/80 lg:text-base">
              {extra
                ? `${pesos(Math.round(now.cost))} a la semana: ${extra} h extra por persona (${now.result.double} dobles y ${now.result.triple} triples), con el tope de ${now.result.limit} h.`
                : `Con ese turno no hay horas extra: cabe en el límite del día y en el tope de ${now.result.limit} h.`}
            </p>
            {now.result.warnings.length > 0 && (
              <ul className="mt-4 flex flex-col gap-2 rounded-3xl bg-card p-4 text-sm text-main lg:p-6 lg:text-base">
                {now.result.warnings.map((warning) => (
                  <li key={warning} className="flex gap-2">
                    <span aria-hidden="true" className="flex h-[1lh] shrink-0 items-center">
                      <HiOutlineExclamationTriangle className="size-4.5 text-warning lg:size-5" />
                    </span>
                    {warning}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <fieldset>
            <legend className="sr-only">Año</legend>
            <div className="grid h-52 grid-cols-5 items-end gap-2 lg:h-72">
              {years.map((y) => (
                <label key={y.year} className="group relative flex h-full cursor-pointer flex-col justify-end gap-2 text-center">
                  <input type="radio" name="costo-anio" value={y.year} checked={year === y.year} onChange={() => setYear(y.year)} className="peer sr-only" />
                  <span
                    aria-hidden="true"
                    style={{ height: `${Math.max(4, (y.cost / top) * 80)}%` }}
                    className="rounded-3xl bg-on-brand/30 transition-[height,background-color] duration-300 group-hover:bg-on-brand/80 peer-checked:bg-brand"
                  />
                  <span className="rounded-3xl py-2 text-sm font-medium peer-checked:bg-card peer-checked:text-main peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-on-brand lg:text-base">
                    {y.year}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
      <p className="text-sm text-secondary lg:text-base">
        Es una estimación para jornada diurna y {WEEKS} semanas, bruta y solo de las horas extra: sin primas, festivos ni días de descanso trabajados. El sueldo no puede bajar por la reducción de la jornada. {SOURCE_LFT} Consulta tu caso con tu contador o abogado.
      </p>
    </section>
  );
};
