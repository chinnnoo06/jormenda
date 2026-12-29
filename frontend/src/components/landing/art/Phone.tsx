import type { ReactNode } from 'react';
import { Chip } from '@/components/landing/art/Chip';
import { PhoneFrame } from '@/components/landing/art/PhoneFrame';
import { cn } from '@/utils/cn';
import { PHASES } from '@/utils/data/landing/art';

/** Celular con la jornada en la fase que se le pida. `at`: entrada, inicio y fin de pausa, salida. */
export function Phone({ phase, at, clock, className }: { phase: number; at: string[]; clock: ReactNode; className?: string }) {
  const rows: [string, string, boolean][] = [['Entrada', phase > 0 ? at[0] : '—', phase > 0], ['Pausa', phase > 2 ? `${at[1]} a ${at[2]}` : phase > 1 ? `${at[1]} a …` : '—', phase > 2], ['Salida', phase > 3 ? at[3] : '—', phase > 3]];
  return (
    <PhoneFrame className={className}>
      <div className="mb-[0.8em] rounded-[1.4em] bg-white p-[1.1em]">
        <p className="text-[0.8em] text-landing-mute-strong">Hora actual</p>
        <p className="text-[3.2em] leading-[1.1] font-semibold tracking-[-0.03em] text-landing-brand tabular-nums">{clock}</p>
      </div>
      <p className={cn('mb-[0.8em] rounded-full py-[0.95em] text-center font-semibold text-white transition-colors duration-300', phase === 4 ? 'bg-landing-ok' : 'bg-landing-brand')}>{PHASES[phase]}</p>
      <ul className="rounded-[1.4em] bg-white px-[1.1em] py-[0.4em]">
        {rows.map(([name, hour, done]) => (
          <li key={name} className="flex h-[4.1em] items-center justify-between border-b border-landing-hairline last:border-0">
            <span><b className="block leading-[1.2] font-semibold">{name}</b><span className="text-[0.85em] text-landing-mute-strong">{hour}</span></span>
            <Chip state={done ? 'Registrada' : 'Pendiente'} />
          </li>
        ))}
      </ul>
    </PhoneFrame>
  );
}
