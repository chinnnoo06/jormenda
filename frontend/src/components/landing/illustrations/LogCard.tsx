import { Card } from '@/components/landing/illustrations/Card';
import { ART_SMALL, appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOG_ROWS } from '@/utils/data/landing/art';
import { LOOP } from '@/utils/motion/illustrations';

// La bitácora de una corrección, renglón por renglón.
export const LogCard = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(LOOP.log);
  return (
    <Card ref={ref} title="Bitácora" className={cn('w-[22em]', className)}>
      <ol className="relative flex flex-col gap-[1em] before:absolute before:inset-y-[0.75em] before:left-[0.25em] before:w-px before:bg-line">
        {LOG_ROWS.map(([at, who, what], i) => (
          <li key={at} className={cn('relative flex flex-col gap-[0.25em] pl-[1.5em]', appear(step > i))}>
            <span className={cn('absolute top-[0.5em] left-0 size-[0.5em] rounded-full', i === 2 ? 'bg-brand' : 'bg-main')} />
            <span>
              <b className="font-medium">{who}</b> {what}
            </span>
            <span className={cn('text-secondary tabular-nums', ART_SMALL)}>{at}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
};
