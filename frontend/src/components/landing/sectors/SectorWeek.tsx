import { HiOutlineExclamationTriangle } from 'react-icons/hi2';
import type { TSectorWeek } from '@/types/landing/solutions';
import { cn } from '@/utils/cn';
import { WEEK_DAYS } from '@/utils/data/landing/law';
import { calculateOvertimeWeek } from '@/utils/landing/overtimeWeek';

type TSectorWeekProps = {
  week: TSectorWeek;
};

const YEAR = 2027;

const COLUMNS = ['Día', 'Trabajadas', 'Ordinarias', 'Extra'];

const hours = (value: number) => `${value} h`;

// Una semana de ejemplo del giro, como pieza de la portada. Las cuentas son las de la calculadora (y las del backend)
// para una jornada diurna en 2027: el límite del día, el tope de la semana y las dobles antes que las triples.
export const SectorWeek = ({ week }: TSectorWeekProps) => {
  const result = calculateOvertimeWeek(YEAR, week.hours, 0);
  const worked = week.hours.reduce((sum, value) => sum + value, 0);
  const totals = [hours(worked), hours(result.ordinary), hours(result.double + result.triple)];

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 rounded-3xl bg-card p-4 lg:p-12">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-brand lg:text-base">Una semana típica en {YEAR}, en jornada diurna</p>
        <p className="text-base font-medium lg:text-lg">{week.label}</p>
      </div>
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-left text-sm tabular-nums lg:text-lg">
          <caption className="sr-only">Horas de una semana de ejemplo: {week.label}</caption>
          <thead>
            <tr className="text-secondary">
              {COLUMNS.map((column) => (
                <th key={column} scope="col" className="pr-4 pb-4 font-medium last:pr-0">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {WEEK_DAYS.map((day, i) => {
              const { worked: dayWorked, ordinary, extra } = result.days[i];
              return (
                <tr key={day} className="border-t border-line">
                  <th scope="row" className="py-4 pr-4 font-semibold whitespace-nowrap">{day}</th>
                  {dayWorked ? (
                    <>
                      <td className="py-4 pr-4">{hours(dayWorked)}</td>
                      <td className="py-4 pr-4">{hours(ordinary)}</td>
                      <td className={cn('py-4', extra > 0 && 'font-semibold text-brand')}>{extra ? hours(extra) : '—'}</td>
                    </>
                  ) : (
                    <td colSpan={3} className="py-4 text-secondary">Descanso</td>
                  )}
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-main">
              <th scope="row" className="pt-4 pr-4 font-semibold">Semana</th>
              {totals.map((total, i) => (
                <td key={i} className={cn('pt-4 pr-4 font-semibold last:pr-0', i === totals.length - 1 && 'text-brand')}>{total}</td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="flex flex-wrap gap-2 text-sm font-medium lg:text-base">
        <span className="rounded-3xl bg-surface px-4 py-2">{hours(result.double)} dobles</span>
        <span className="rounded-3xl bg-brand/10 px-4 py-2 text-brand">{hours(result.triple)} triples</span>
        <span className="rounded-3xl bg-surface px-4 py-2 text-secondary">Tope de {result.limit} h ordinarias</span>
      </div>
      {result.warnings.length > 0 && (
        <ul className="flex flex-col gap-2 text-sm lg:text-base">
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
      <p className="text-sm text-secondary lg:text-base">{week.note}</p>
    </div>
  );
};
