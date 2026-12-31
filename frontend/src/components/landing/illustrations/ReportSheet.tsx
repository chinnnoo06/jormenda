import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { REPORT_DAYS } from '@/utils/data/landing/bento';
import { formatMinutes } from '@/utils/formatHours';
import { LOOP } from '@/utils/motion/illustrations';

const TOTAL = REPORT_DAYS.reduce((sum, d) => sum + d.minutes, 0);

// El reporte como hoja, con otra detrás.
export const ReportSheet = () => {
  const { ref, step } = useLoop(...LOOP.sheet);
  return (
    <div ref={ref} className="relative w-full max-w-[24em]">
      <span className="absolute inset-0 rotate-6 rounded-xl bg-card/50 shadow-md" />
      <div className="relative flex -rotate-2 flex-col rounded-xl bg-card p-[1.6em] text-left leading-snug text-main shadow-md">
        <div className="flex items-start justify-between gap-[1em]">
          <p className="flex flex-col">
            <b className="text-[1.25em] leading-tight font-semibold">Registro de jornada</b>
            <span className="text-[0.88em] text-secondary">Luis Hernández, enero 2027</span>
          </p>
          <img src={isotipo} alt="" width={36} height={36} className="size-[2.2em]" />
        </div>
        <p className="mt-[1em] grid grid-cols-4 border-b border-main pb-[0.4em] text-[0.82em] text-secondary">
          <span>Día</span>
          <span>Entrada</span>
          <span>Salida</span>
          <span className="text-right">Total</span>
        </p>
        {REPORT_DAYS.map((d, i) => (
          <p key={d.day} className={cn('grid grid-cols-4 border-b border-line py-[0.5em] tabular-nums transition-opacity duration-300', step > i ? 'opacity-100' : 'opacity-15')}>
            <span>{d.day}</span>
            <span>{d.entry}</span>
            <span>{d.exit}</span>
            <span className="text-right font-medium text-brand">{formatMinutes(d.minutes)}</span>
          </p>
        ))}
        <p className="mt-[0.8em] flex items-center justify-between text-[0.85em]">
          <span className="text-secondary">* Corrección aceptada</span>
          <b className="text-[1.2em] font-semibold tabular-nums">{formatMinutes(TOTAL)} h</b>
        </p>
      </div>
    </div>
  );
};
