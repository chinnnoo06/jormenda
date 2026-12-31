import { Card } from '@/components/landing/illustrations/Card';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { formatMinutes } from '@/utils/formatHours';
import { LOOP } from '@/utils/motion/illustrations';

// Minutos de la semana y del tope semanal de 2027 (46 h).
const WORKED = 2490;
const LIMIT = 2760;

// Las horas de la semana suben hasta su total.
export const HoursCounter = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(...LOOP.hours);
  const steps = LOOP.hours[0] - 1;
  const min = Math.round((WORKED * step) / steps);
  return (
    <Card ref={ref} title="Horas de la semana" tag="2027" className={cn('w-[20em]', className)}>
      <p className="text-[3.6em] leading-none font-semibold tracking-tight text-brand tabular-nums">
        {formatMinutes(min)}
        <span className="ml-[0.2em] text-[0.4em] font-medium tracking-normal">h</span>
      </p>
      <div className="mt-[1.3em] h-[0.5em] overflow-hidden rounded-full bg-surface">
        <div className="h-full rounded-full bg-brand" style={{ width: `${(min / LIMIT) * 100}%` }} />
      </div>
      <p className="mt-[0.9em] flex justify-between text-[0.88em] text-secondary">
        <span>Límite semanal</span>
        <b className="font-medium text-main tabular-nums">{formatMinutes(LIMIT)} h</b>
      </p>
    </Card>
  );
};
