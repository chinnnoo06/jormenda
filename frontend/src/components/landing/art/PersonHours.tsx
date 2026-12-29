import { Card } from '@/components/landing/art/Card';
import { Face } from '@/components/landing/art/Face';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { OVERTIME_YEAR, PEOPLE } from '@/utils/data/landing/art';
import { SOURCE_LFT } from '@/utils/data/landing/law';

export function PersonHours({ className }: { className?: string }) {
  const { ref, step } = useLoop(8, 160, 14);
  return (
    <Card ref={ref} title="Horas extra" className={cn('w-[23em]', className)}>
      <div className="flex items-center gap-[0.9em]">
        <Face who="luis" className="size-[3.2em]" />
        <span className="flex-1"><b className="block font-semibold">{PEOPLE[0]}</b><span className="text-[0.85em] text-landing-mute-strong">Esta semana</span></span>
        <span className="text-[3em] leading-none font-semibold text-landing-brand tabular-nums">{step}<span className="text-[0.5em]"> h</span></span>
      </div>
      <p className="mt-[1.2em] flex justify-between border-t border-landing-hairline pt-[0.9em] text-[0.9em]"><span className="text-landing-mute-strong">Tope semanal en {OVERTIME_YEAR.year}</span><b className="font-semibold">{OVERTIME_YEAR.extra} h</b></p>
      <p className="mt-[0.6em] text-[0.75em] text-landing-mute-strong">{SOURCE_LFT}</p>
    </Card>
  );
}
