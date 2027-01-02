import { cn } from '@/utils/cn';
import { HOLIDAYS_2027, MONTHS } from '@/utils/data/landing/law';
import { weekday } from '@/utils/landing/law';

const DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

const monthLength = (month: number) => new Date(Date.UTC(2027, month, 0)).getUTCDate();

// Los doce meses de 2027 con los descansos obligatorios marcados. Es una imagen para los lectores de pantalla: la lista va aparte, en texto.
export const YearCalendar = () => (
  <div role="img" aria-label="Calendario de 2027 con los siete descansos obligatorios marcados" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    {MONTHS.map((name, i) => {
      const month = i + 1;
      const off = HOLIDAYS_2027.filter((h) => h.month === month).map((h) => h.day);

      return (
        <div key={name} className="flex flex-col gap-4 rounded-3xl border border-line bg-card p-6">
          <p className="text-base font-semibold lg:text-lg">{name}</p>
          <div className="grid grid-cols-7 text-center text-sm tabular-nums lg:text-base">
            {DAYS.map((day, k) => (
              <span key={k} className="pb-2 text-secondary">{day}</span>
            ))}
            {Array.from({ length: monthLength(month) }, (_, d) => (
              <span key={d} style={d ? undefined : { gridColumnStart: ((weekday(month, 1) + 6) % 7) + 1 }} className="flex aspect-square items-center justify-center">
                <span className={cn('flex size-full max-h-8 max-w-8 items-center justify-center rounded-full', off.includes(d + 1) && 'bg-brand font-semibold text-on-brand')}>{d + 1}</span>
              </span>
            ))}
          </div>
        </div>
      );
    })}
  </div>
);
