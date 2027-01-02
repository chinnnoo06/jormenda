import { useState } from 'react';
import { HiOutlineExclamationTriangle } from 'react-icons/hi2';
import { Input } from '@/components/landing/ui/form/Input';
import { Label } from '@/components/landing/ui/form/Label';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { cn } from '@/utils/cn';
import { WEEK, WEEK_DAYS } from '@/utils/data/landing/law';
import { formatMoney } from '@/utils/formatMoney';
import { calculateOvertimeWeek } from '@/utils/landing/overtimeWeek';
import { clampNumber } from '@/utils/landing/numbers';

// El ejemplo de CLAUDE.md: 46 ordinarias, 9 dobles y 5 triples en 2027 (con aviso fuerte y extra en 5 días).
const EXAMPLE = ['12', '12', '11', '9', '8', '8', '0'];

const HOURS = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 2 });
const hours = (n: number) => `${HOURS.format(n)} h`;

// La semana día por día (jornada diurna) y su resultado al lado: horas dobles y triples, el pago de las extra y los avisos.
export const OvertimeCalculator = () => {
  const [year, setYear] = useState(2027);
  const [days, setDays] = useState(EXAMPLE);
  const [daily, setDaily] = useState('500');

  const result = calculateOvertimeWeek(
    year,
    days.map((value) => clampNumber(value, 24)),
    clampNumber(daily, 100000),
  );

  const rows: [string, string][] = [
    [`Ordinarias (tope de ${result.limit} h)`, hours(result.ordinary)],
    [`Dobles (hasta ${result.doubleCap} h)`, hours(result.double)],
    ['Triples', hours(result.triple)],
    ['Valor de una hora normal', formatMoney(Math.round(result.hour * 100))],
  ];

  const setDay = (index: number, value: string) => setDays((current) => current.map((day, i) => (i === index ? value : day)));

  return (
    <section id="calculadora" className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
      <div className="flex flex-col gap-4 lg:flex-row">
        <form onSubmit={(event) => event.preventDefault()} className="flex min-w-0 flex-col gap-8 rounded-3xl bg-card p-6 lg:w-7/12 lg:p-12">
          <SectionTitle>Tu semana</SectionTitle>

          <fieldset className="flex flex-col gap-4">
            <legend className="mb-4 text-base text-secondary lg:text-lg">Año</legend>
            <div className="grid grid-cols-5 gap-2">
              {WEEK.map((w) => (
                <label
                  key={w.year}
                  className={cn(
                    'flex h-12 cursor-pointer items-center justify-center rounded-xl text-sm font-medium transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand lg:h-14 lg:text-base',
                    year === w.year ? 'bg-main text-on-brand' : 'bg-page hover:bg-brand/10 hover:text-brand',
                  )}
                >
                  <input type="radio" name="anio" value={w.year} checked={year === w.year} onChange={() => setYear(w.year)} className="sr-only" />
                  {w.year}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-4">
            <legend className="mb-4 text-base text-secondary lg:text-lg">Horas trabajadas cada día (deja en 0 el de descanso)</legend>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
              {WEEK_DAYS.map((name, index) => (
                <div key={name} className="flex flex-col gap-2">
                  <Label htmlFor={`horas-${index}`}>{name.slice(0, 3)}</Label>
                  <Input id={`horas-${index}`} type="number" inputMode="decimal" min={0} max={24} step={0.25} aria-label={`Horas del ${name.toLowerCase()}`} value={days[index]} onChange={(event) => setDay(index, event.target.value)} className="px-2 text-center tabular-nums" />
                </div>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-2 sm:max-w-80">
            <Label htmlFor="calculadora-salario">Salario diario, en pesos</Label>
            <Input id="calculadora-salario" type="number" inputMode="decimal" min={0} value={daily} onChange={(event) => setDaily(event.target.value)} className="tabular-nums" />
          </div>
        </form>

        <div aria-live="polite" className="flex min-w-0 flex-col justify-between gap-8 rounded-3xl bg-brand p-6 text-on-brand lg:w-5/12 lg:p-12">
          <div className="flex flex-col gap-2">
            <p className="text-base font-medium lg:text-lg">Horas extra a pagar esta semana</p>
            <p className="text-5xl font-semibold tracking-tight tabular-nums lg:text-7xl">{formatMoney(Math.round(result.pay * 100))}</p>
          </div>
          <dl className="flex flex-col text-sm lg:text-base">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 border-t border-on-brand/30 py-4">
                <dt>{label}</dt>
                <dd className="font-semibold whitespace-nowrap tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          {result.warnings.length > 0 && (
            <ul className="flex flex-col gap-4 rounded-3xl bg-card p-4 text-sm text-main lg:p-6 lg:text-base">
              {result.warnings.map((warning) => (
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
      </div>
      <p className="text-sm text-secondary lg:text-base">
        Es una estimación para jornada diurna, bruta y solo de las horas extra: no incluye el salario de la semana, primas, festivos ni días de descanso trabajados. Artículos 61, 66 y 68 de la Ley Federal del Trabajo. Consulta tu caso con tu contador o abogado.
      </p>
    </section>
  );
};
