import { Card } from '@/components/landing/illustrations/Card';
import { Chip } from '@/components/landing/illustrations/Chip';
import { Face } from '@/components/landing/illustrations/Face';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { CREW, TEAM_ROWS } from '@/utils/data/landing/art';
import { LOOP } from '@/utils/motion/illustrations';

// El equipo de hoy, resaltando a una persona a la vez.
export const TeamCard = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(...LOOP.team);
  return (
    <Card ref={ref} title="Tu equipo hoy" tag="4 personas" className={cn('w-[23em]', className)}>
      <ul className="-mx-[0.7em] flex flex-col gap-[0.2em]">
        {TEAM_ROWS.map(([name, at, state], i) => (
          <li key={name} className={cn('flex items-center gap-[0.8em] rounded-xl p-[0.7em] transition-all duration-300', i === step ? 'scale-103 bg-brand/10' : 'opacity-70')}>
            <Face who={CREW[i]} />
            <span className="flex-1">
              <b className="block leading-tight font-medium">{name}</b>
              <span className="text-[0.82em] text-secondary tabular-nums">{at}</span>
            </span>
            <Chip state={state} />
          </li>
        ))}
      </ul>
    </Card>
  );
};
