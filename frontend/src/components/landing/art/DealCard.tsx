import { LuCheck } from 'react-icons/lu';
import { Card } from '@/components/landing/art/Card';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { DEAL_POINTS } from '@/utils/data/landing/art';

export function DealCard({ className }: { className?: string }) {
  const { ref, step } = useLoop(5, 750);
  return (
    <Card ref={ref} title="Así se registra tu jornada" className={cn('w-[22em]', className)}>
      <ul className="flex flex-col gap-[0.8em]">
        {DEAL_POINTS.map((t, i) => (
          <li key={t} className="flex items-center gap-[0.7em]">
            <span className={cn('flex size-[1.5em] shrink-0 items-center justify-center rounded-full transition-colors duration-300', step > i ? 'bg-landing-brand text-white' : 'bg-landing-icon-bg text-transparent')}><LuCheck aria-hidden="true" className="size-[0.9em]" strokeWidth={3} /></span>
            {t}
          </li>
        ))}
      </ul>
      <svg viewBox="0 0 220 50" aria-hidden="true" className="mt-[1.2em] w-full border-b border-landing-line fill-none stroke-landing-ink stroke-2">
        <path pathLength={1} strokeDasharray={1} strokeDashoffset={step > 3 ? 0 : 1} className="transition-[stroke-dashoffset] duration-900" d="M30 38c14-34 24-32 20-8s10 12 16-4 12-10 10 4 12 8 20-4 10 14 22 2 14 8 30-4 20 4 36-2" />
      </svg>
      <p className="mt-[0.5em] text-[0.82em] text-landing-mute-strong">Aceptado por el trabajador</p>
    </Card>
  );
}
