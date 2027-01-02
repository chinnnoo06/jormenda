import { Card } from '@/components/landing/illustrations/Card';
import { Chip } from '@/components/landing/illustrations/Chip';
import { ART_SMALL } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

const ROWS = [['Entrada', '8:02'], ['Descanso', '13:00 a 13:40'], ['Salida', '17:04']];

// Entrada, descanso y salida de un día, que se van completando.
export const DayCard = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(LOOP.day);
  return (
    <Card ref={ref} title="Tu día" tag="9:02 h" className={cn('w-[19em]', className)}>
      <ul>
        {ROWS.map(([name, at], i) => (
          <li key={name} className="flex h-[4em] items-center justify-between border-t border-line">
            <span className="flex flex-col gap-[0.25em]">
              <b className="leading-none font-medium">{name}</b>
              <span className={cn('text-secondary tabular-nums', ART_SMALL)}>{step > i ? at : '—'}</span>
            </span>
            <Chip state={step > i ? 'Registrada' : 'Pendiente'} />
          </li>
        ))}
      </ul>
    </Card>
  );
};
