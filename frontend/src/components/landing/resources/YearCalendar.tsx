import { cn } from '@/utils/cn';
import { HOLIDAYS_2027, MONTHS } from '@/utils/data/landing/law';
import { weekday } from '@/utils/landing/law';

const DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

const length = (month: number) => new Date(Date.UTC(2027, month, 0)).getUTCDate();

/** Los doce meses de 2027 con los descansos obligatorios marcados. La lista de fechas va aparte, en texto. */
export function YearCalendar() {
  return (
    <div role="img" aria-label="Calendario de 2027 con los siete descansos obligatorios marcados" className={cn('grid grid-cols-1 gap-3.5 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-5')}>
      {MONTHS.map((name, i) => {
        const month = i + 1;
        const off = HOLIDAYS_2027.filter((h) => h.month === month).map((h) => h.day);
        return (
          <div key={name} className={cn('rounded-landing-card-sm p-5 md:p-6.5', off.length ? 'bg-card' : 'bg-card/55')}>
            <p className="mb-3.5 text-[18px]/none font-semibold md:text-[20px]/none">{name}</p>
            <div className="grid grid-cols-7 text-center text-[14px]/none tabular-nums md:text-[15px]/none">
              {DAYS.map((d, k) => <span key={k} className="pb-2.5 text-secondary">{d}</span>)}
              {Array.from({ length: length(month) }, (_, d) => (
                <span key={d} style={d ? undefined : { gridColumnStart: ((weekday(month, 1) + 6) % 7) + 1 }} className="flex aspect-square items-center justify-center">
                  <span className={cn('flex size-full max-h-8.5 max-w-8.5 items-center justify-center rounded-full', off.includes(d + 1) && 'bg-brand font-semibold text-on-brand')}>{d + 1}</span>
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
