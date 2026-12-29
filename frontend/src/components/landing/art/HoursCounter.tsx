import { Card } from '@/components/landing/art/Card';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';

const clock = (min: number) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;

export function HoursCounter({ className }: { className?: string }) {
  const { ref, step } = useLoop(26, 60, 40);
  const min = Math.round((2490 * step) / 25);
  return (
    <Card ref={ref} title="Horas de la semana" tag="2027" className={cn('w-[20em]', className)}>
      <p className="text-[3.6em] leading-none font-semibold tracking-[-0.03em] text-landing-brand tabular-nums">{clock(min)}<span className="ml-[0.2em] text-[0.4em] font-medium tracking-normal">h</span></p>
      <div className="mt-[1.3em] h-[0.5em] overflow-hidden rounded-full bg-landing-icon-bg"><div className="h-full rounded-full bg-landing-brand" style={{ width: `${(min / 2760) * 100}%` }} /></div>
      <p className="mt-[0.9em] flex justify-between text-[0.88em] text-landing-mute-strong"><span>Límite semanal</span><b className="font-semibold text-landing-ink">46:00 h</b></p>
    </Card>
  );
}
