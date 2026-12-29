import { Card } from '@/components/landing/art/Card';
import { Chip } from '@/components/landing/art/Chip';
import { Face } from '@/components/landing/art/Face';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { CREW, TEAM_ROWS } from '@/utils/data/landing/art';

export function TeamCard({ className }: { className?: string }) {
  const { ref, step } = useLoop(4, 1100, 0);
  return (
    <Card ref={ref} title="Tu equipo hoy" tag="4 personas" className={cn('w-[23em]', className)}>
      <ul className="-mx-[0.7em] flex flex-col gap-[0.2em]">
        {TEAM_ROWS.map(([name, at, state], i) => (
          <li key={name} className={cn('flex items-center gap-[0.8em] rounded-[0.9em] p-[0.7em] transition-all duration-500', i === step ? 'scale-103 bg-landing-tint' : 'opacity-70')}>
            <Face who={CREW[i]} />
            <span className="flex-1"><b className="block leading-[1.2] font-semibold">{name}</b><span className="text-[0.82em] text-landing-mute-strong">{at}</span></span>
            <Chip state={state} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
