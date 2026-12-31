import { Card } from '@/components/landing/illustrations/Card';
import { Face } from '@/components/landing/illustrations/Face';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { OVERTIME_YEAR, PEOPLE } from '@/utils/data/landing/art';
import { SOURCE_LFT } from '@/utils/data/landing/law';
import { LOOP } from '@/utils/motion/illustrations';

// Las horas extra de una persona suben junto al tope semanal del año.
export const PersonHours = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(...LOOP.extra);
  return (
    <Card ref={ref} title="Horas extra" className={cn('w-[23em]', className)}>
      <div className="flex items-center gap-[0.9em]">
        <Face who="luis" className="size-[3.2em]" />
        <span className="flex-1">
          <b className="block font-medium">{PEOPLE[0]}</b>
          <span className="text-[0.85em] text-secondary">Esta semana</span>
        </span>
        <span className="text-[3em] leading-none font-semibold text-brand tabular-nums">
          {step}
          <span className="text-[0.5em]"> h</span>
        </span>
      </div>
      <p className="mt-[1.2em] flex justify-between border-t border-line pt-[0.9em] text-[0.9em]">
        <span className="text-secondary">Tope semanal en {OVERTIME_YEAR.year}</span>
        <b className="font-medium">{OVERTIME_YEAR.extra} h</b>
      </p>
      <p className="mt-[0.6em] text-[0.75em] text-secondary">{SOURCE_LFT}</p>
    </Card>
  );
};
