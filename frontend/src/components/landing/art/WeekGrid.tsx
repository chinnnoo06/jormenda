import { Card } from '@/components/landing/art/Card';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { TEAM, WEEK_CELLS, WEEK_LETTERS } from '@/utils/data/landing/art';

export function WeekGrid({ className }: { className?: string }) {
  const { ref, step } = useLoop(16, 170, 14);
  return (
    <Card ref={ref} title="Horas trabajadas por día" tag="horas:minutos" className={cn('w-[24em]', className)}>
      <div className="grid grid-cols-[auto_repeat(5,1fr)] items-center gap-[0.35em] text-center text-[0.82em]">
        <span />
        {WEEK_LETTERS.map((d, i) => <span key={i} className="text-landing-mute-strong">{d}</span>)}
        {TEAM.map((name, r) => [
          <b key={name} className="text-left font-semibold whitespace-nowrap">{name}</b>,
          ...WEEK_LETTERS.map((_, c) => {
            const i = r * 5 + c;
            return <span key={`${r}${c}`} className={cn('rounded-[0.5em] py-[0.7em] transition-colors duration-300', step > i ? (i === 10 ? 'bg-landing-brand text-white' : 'bg-landing-tint text-landing-brand') : 'bg-landing-icon-bg text-transparent')}>{WEEK_CELLS[i]}</span>;
          }),
        ])}
      </div>
    </Card>
  );
}
