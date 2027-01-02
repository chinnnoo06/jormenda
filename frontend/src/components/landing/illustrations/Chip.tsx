import { ART_RADIUS, ART_SMALL } from '@/components/landing/illustrations/styles';
import type { TMarkState } from '@/types/landing/art';
import { cn } from '@/utils/cn';

// Los mismos tonos y la misma forma que el `Badge` del panel: bien (`active`), atención (`alert`) e inactivo (`muted`).
const TONE: Record<TMarkState, string> = {
  Registrada: 'border-success/30 bg-success/10 text-success',
  Aceptada: 'border-success/30 bg-success/10 text-success',
  Trabajando: 'border-success/30 bg-success/10 text-success',
  'Esperando respuesta': 'border-warning/30 bg-warning/10 text-warning',
  'En desacuerdo': 'border-warning/30 bg-warning/10 text-warning',
  'En descanso': 'border-warning/30 bg-warning/10 text-warning',
  Pendiente: 'border-line bg-surface text-secondary',
  'Fuera de turno': 'border-line bg-surface text-secondary',
};

export const Chip = ({ state }: { state: TMarkState }) => (
  <span key={state} className={cn('inline-flex h-[1.75em] w-fit shrink-0 animate-landing-pop items-center border px-[0.5em] font-medium whitespace-nowrap', ART_RADIUS, ART_SMALL, TONE[state])}>
    {state}
  </span>
);
