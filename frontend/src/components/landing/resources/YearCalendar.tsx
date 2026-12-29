import { TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { HOLIDAYS_2027, MONTHS } from '@/utils/data/landing/law';
import { weekday } from '@/utils/landing/law';

const DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

const length = (month: number) => new Date(Date.UTC(2027, month, 0)).getUTCDate();

/** Los doce meses de 2027 con los descansos obligatorios marcados. La lista de fechas va aparte, en texto. */
export function YearCalendar() {
  return (
    <div role="img" aria-label="Calendario de 2027 con los siete descansos obligatorios marcados" className={cn('grid grid-cols-1 gap-14 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-20', TABLET)}>
      {MONTHS.map((name, i) => {
        const month = i + 1;
        const off = HOLIDAYS_2027.filter((h) => h.month === month).map((h) => h.day);
        return (
          <div key={name} className={cn('rounded-landing-card-sm p-20 md:p-26', off.length ? 'bg-white' : 'bg-white/55')}>
            <p className="mb-14 text-[calc(1.8*var(--landing-rem))]/none font-semibold md:text-[calc(2*var(--landing-rem))]/none">{name}</p>
            <div className="grid grid-cols-7 text-center text-[calc(1.4*var(--landing-rem))]/none tabular-nums md:text-[calc(1.5*var(--landing-rem))]/none">
              {DAYS.map((d, k) => <span key={k} className="pb-10 text-landing-mute-strong">{d}</span>)}
              {Array.from({ length: length(month) }, (_, d) => (
                <span key={d} style={d ? undefined : { gridColumnStart: ((weekday(month, 1) + 6) % 7) + 1 }} className="flex aspect-square items-center justify-center">
                  <span className={cn('flex size-full max-h-34 max-w-34 items-center justify-center rounded-full', off.includes(d + 1) && 'bg-landing-brand font-semibold text-white')}>{d + 1}</span>
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
