import { Card } from '@/components/landing/illustrations/Card';
import { Chip } from '@/components/landing/illustrations/Chip';
import { Face } from '@/components/landing/illustrations/Face';
import { ART_RADIUS, ART_SMALL } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { CREW, TEAM_ROWS } from '@/utils/data/landing/art';
import { LOOP } from '@/utils/motion/illustrations';

// El equipo de hoy con el estado de cada quien, como «Tu gente hoy» del panel, resaltando a una persona a la vez.
export const TeamCard = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(LOOP.team);
  return (
    <Card ref={ref} title="Tu gente hoy" tag="4 personas" className={cn('w-[23em]', className)}>
      <ul className="mx-[-0.5em]flex flex-col gap-[0.25em]">
        {TEAM_ROWS.map(([name, at, state], i) => (
          <li key={name} className={cn('flex items-center gap-[0.75em] p-[0.5em] transition-all duration-300', ART_RADIUS, i === step ? 'bg-surface' : 'opacity-70')}>
            <Face who={CREW[i]} />
            <span className="flex flex-1 flex-col gap-[0.25em]">
              <b className="leading-none font-medium">{name}</b>
              <span className={cn('text-secondary tabular-nums', ART_SMALL)}>{at}</span>
            </span>
            <Chip state={state} />
          </li>
        ))}
      </ul>
    </Card>
  );
};
