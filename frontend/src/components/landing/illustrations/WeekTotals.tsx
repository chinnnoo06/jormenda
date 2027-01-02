import { Card } from '@/components/landing/illustrations/Card';
import { ART_SMALL } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { PEOPLE, WEEK_TOTALS } from '@/utils/data/landing/art';
import { WEEK } from '@/utils/data/landing/law';
import { formatMinutes } from '@/utils/formatHours';
import { LOOP } from '@/utils/motion/illustrations';

// Tope semanal de 2027, en minutos: el largo completo de cada barra.
const LIMIT = WEEK[1].hours * 60;

// Las horas de cada persona en la semana, llenando su barra.
export const WeekTotals = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(LOOP.totals);
  return (
    <Card ref={ref} title="Horas por persona" tag="Semana del 11 al 15 ene" className={cn('w-[25em]', className)}>
      <ul className="flex flex-col gap-[1em]">
        {WEEK_TOTALS.map((min, i) => (
          <li key={PEOPLE[i]} className="flex flex-col gap-[0.5em]">
            <p className={cn('flex justify-between', ART_SMALL)}>
              <span>{PEOPLE[i]}</span>
              <b className="font-medium tabular-nums">{formatMinutes(min)} h</b>
            </p>
            <div className="h-[0.5em] overflow-hidden rounded-full bg-surface">
              <div className="h-full rounded-full bg-brand transition-[width] duration-300" style={{ width: step > i ? `${(min / LIMIT) * 100}%` : 0 }} />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
};
