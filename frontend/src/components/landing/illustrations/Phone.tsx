import type { ReactNode } from 'react';
import { Chip } from '@/components/landing/illustrations/Chip';
import { PhoneFrame } from '@/components/landing/illustrations/PhoneFrame';
import { ART_FIGURE, ART_RADIUS, ART_SMALL } from '@/components/landing/illustrations/styles';
import { cn } from '@/utils/cn';
import { PHASES } from '@/utils/data/landing/art';

// Celular con la jornada en la fase que se le pida. `at`: entrada, inicio y fin de descanso, salida.
export const Phone = ({ phase, at, clock, className }: { phase: number; at: string[]; clock: ReactNode; className?: string }) => {
  const rows: [string, string, boolean][] = [['Entrada', phase > 0 ? at[0] : '—', phase > 0], ['Descanso', phase > 2 ? `${at[1]} a ${at[2]}` : phase > 1 ? `${at[1]} a …` : '—', phase > 2], ['Salida', phase > 3 ? at[3] : '—', phase > 3]];
  return (
    <PhoneFrame className={className}>
      <div className="flex flex-col gap-[0.75em]">
        <div className={cn('flex flex-col gap-[0.5em] border border-line bg-card p-[1em]', ART_RADIUS)}>
          <p className={cn('text-secondary', ART_SMALL)}>Hora actual</p>
          <p className={ART_FIGURE}>{clock}</p>
        </div>
        <p className={cn('flex h-[3em] items-center justify-center font-medium text-on-brand transition-colors duration-300', ART_RADIUS, phase === 4 ? 'bg-success' : 'bg-brand')}>{PHASES[phase]}</p>
        <ul className={cn('border border-line bg-card px-[1em]', ART_RADIUS)}>
          {rows.map(([name, hour, done]) => (
            <li key={name} className="flex h-[4em] items-center justify-between border-b border-line last:border-0">
              <span className="flex flex-col gap-[0.25em]">
                <b className="leading-none font-medium">{name}</b>
                <span className={cn('text-secondary tabular-nums', ART_SMALL)}>{hour}</span>
              </span>
              <Chip state={done ? 'Registrada' : 'Pendiente'} />
            </li>
          ))}
        </ul>
      </div>
    </PhoneFrame>
  );
};
