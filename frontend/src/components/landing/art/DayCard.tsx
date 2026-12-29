import { Card } from '@/components/landing/art/Card';
import { Chip } from '@/components/landing/art/Chip';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';

/** Entrada, pausa y salida de un día, que se van completando. */
export function DayCard({ className }: { className?: string }) {
  const { ref, step } = useLoop(4, 1000);
  return (
    <Card ref={ref} title="Tu día" tag="8:22 h" className={cn('w-[19em]', className)}>
      <ul>
        {[['Entrada', '08:02'], ['Pausa', '13:00 a 13:40'], ['Salida', '17:04']].map(([name, at], i) => (
          <li key={name} className="flex h-[4em] items-center justify-between border-t border-landing-hairline">
            <span><b className="block leading-[1.2] font-semibold">{name}</b><span className="text-[0.85em] text-landing-mute-strong">{step > i ? at : '—'}</span></span>
            <Chip state={step > i ? 'Registrada' : 'Pendiente'} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
