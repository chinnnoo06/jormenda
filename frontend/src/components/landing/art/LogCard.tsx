import { Card } from '@/components/landing/art/Card';
import { dim } from '@/components/landing/art/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOG_ROWS } from '@/utils/data/landing/art';

export function LogCard({ className }: { className?: string }) {
  const { ref, step } = useLoop(4, 900);
  return (
    <Card ref={ref} title="Bitácora" className={cn('w-[22em]', className)}>
      <ol className="relative flex flex-col gap-[1.1em] before:absolute before:inset-y-[0.7em] before:left-[0.32em] before:w-px before:bg-landing-line">
        {LOG_ROWS.map(([at, who, what], i) => (
          <li key={at} className={cn('relative pl-[1.8em]', dim(step > i))}>
            <span className={cn('absolute top-[0.4em] left-0 size-[0.7em] rounded-full', i === 2 ? 'bg-landing-brand' : 'bg-landing-ink')} />
            <b className="font-semibold">{who}</b> {what}
            <span className="block text-[0.82em] text-landing-mute-strong">{at}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
}
