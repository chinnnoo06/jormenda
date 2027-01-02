import { Card } from '@/components/landing/illustrations/Card';
import { ART_RADIUS, ART_SMALL } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { TEAM, WEEK_CELLS, WEEK_LETTERS } from '@/utils/data/landing/art';
import { LOOP } from '@/utils/motion/illustrations';

// La semana de tres personas, que se llena casilla por casilla. La que se sale de lo normal resalta.
export const WeekGrid = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(LOOP.week);
  return (
    <Card ref={ref} title="Horas trabajadas por día" tag="horas:minutos" className={cn('w-[24em]', className)}>
      <div className={cn('flex flex-col gap-[0.5em] text-center tabular-nums', ART_SMALL)}>
        <div className="flex items-center gap-[0.5em]">
          <span className="w-[8em] shrink-0" />
          <span className="grid flex-1 grid-cols-5 gap-[0.5em]">
            {WEEK_LETTERS.map((d, i) => <span key={i} className="text-secondary">{d}</span>)}
          </span>
        </div>
        {TEAM.map((name, r) => (
          <div key={name} className="flex items-center gap-[0.5em]">
            <b className="w-[8em] shrink-0 text-left font-medium whitespace-nowrap">{name}</b>
            <span className="grid flex-1 grid-cols-5 gap-[0.5em]">
              {WEEK_LETTERS.map((_, c) => {
                const i = r * 5 + c;
                return (
                  <span key={c} className={cn('py-[0.75em] transition-colors duration-300', ART_RADIUS, step > i ? (i === 10 ? 'bg-brand text-on-brand' : 'bg-brand/10 text-brand') : 'bg-surface text-transparent')}>
                    {WEEK_CELLS[i]}
                  </span>
                );
              })}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};
