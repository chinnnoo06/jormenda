import { Card } from '@/components/landing/illustrations/Card';
import { Face } from '@/components/landing/illustrations/Face';
import { ART_FIGURE_MD, ART_SMALL, ART_TINY } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { OVERTIME_YEAR, PEOPLE } from '@/utils/data/landing/art';
import { SOURCE_LFT } from '@/utils/data/landing/law';
import { LOOP } from '@/utils/motion/illustrations';

// Las horas extra de una persona suben junto al tope semanal del año.
export const PersonHours = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(LOOP.extra);
  return (
    <Card ref={ref} title="Horas extra" className={cn('w-[23em]', className)}>
      <div className="flex flex-col gap-[1em]">
        <div className="flex items-center gap-[1em]">
          <Face who="luis" className="size-[3em]" />
          <span className="flex flex-1 flex-col gap-[0.25em]">
            <b className="leading-none font-medium">{PEOPLE[0]}</b>
            <span className={cn('text-secondary', ART_SMALL)}>Esta semana</span>
          </span>
          <span className={cn('text-brand', ART_FIGURE_MD)}>
            {step}
            <span className="text-[0.5em]"> h</span>
          </span>
        </div>
        <p className={cn('flex justify-between border-t border-line pt-[1em]', ART_SMALL)}>
          <span className="text-secondary">Tope semanal en {OVERTIME_YEAR.year}</span>
          <b className="font-medium">{OVERTIME_YEAR.extra} h</b>
        </p>
        <p className={cn('text-secondary', ART_TINY)}>{SOURCE_LFT}</p>
      </div>
    </Card>
  );
};
