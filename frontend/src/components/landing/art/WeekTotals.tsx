import { Card } from '@/components/landing/art/Card';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { PEOPLE, WEEK_TOTALS } from '@/utils/data/landing/art';

export function WeekTotals({ className }: { className?: string }) {
  const { ref, step } = useLoop(5, 350, 8);
  return (
    <Card ref={ref} title="Horas por persona" tag="Semana del 11 al 15 ene" className={cn('w-[25em]', className)}>
      <ul className="flex flex-col gap-[0.9em]">
        {WEEK_TOTALS.map(([min, label], i) => (
          <li key={label}>
            <p className="flex justify-between text-[0.9em]"><span>{PEOPLE[i]}</span><b className="font-semibold tabular-nums">{label} h</b></p>
            <div className="mt-[0.35em] h-[0.6em] overflow-hidden rounded-full bg-landing-icon-bg"><div className="h-full rounded-full bg-landing-brand transition-[width] duration-700" style={{ width: step > i ? `${(min / 2760) * 100}%` : 0 }} /></div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
