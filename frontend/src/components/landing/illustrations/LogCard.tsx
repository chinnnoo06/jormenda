import { Card } from '@/components/landing/illustrations/Card';
import { appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOG_ROWS } from '@/utils/data/landing/art';
import { LOOP } from '@/utils/motion/illustrations';

// La bitácora de una corrección, renglón por renglón.
export const LogCard = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(...LOOP.log);
  return (
    <Card ref={ref} title="Bitácora" className={cn('w-[22em]', className)}>
      <ol className="relative flex flex-col gap-[1.1em] before:absolute before:inset-y-[0.7em] before:left-[0.32em] before:w-px before:bg-line">
        {LOG_ROWS.map(([at, who, what], i) => (
          <li key={at} className={cn('relative pl-[1.8em]', appear(step > i))}>
            <span className={cn('absolute top-[0.4em] left-0 size-[0.7em] rounded-full', i === 2 ? 'bg-brand' : 'bg-main')} />
            <b className="font-medium">{who}</b> {what}
            <span className="block text-[0.82em] text-secondary tabular-nums">{at}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
};
