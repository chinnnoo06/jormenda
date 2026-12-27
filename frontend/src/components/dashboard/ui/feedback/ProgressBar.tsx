import { cn } from '@/utils/cn';

type TProgressBarProps = {
  /** De 0 a 100. */
  value: number;
  tone?: 'ink' | 'brand' | 'alert' | 'active' | 'card';
  size?: 'sm' | 'md';
  label: string;
  className?: string;
};

// ink = Tinta (por omisión) · brand = color principal · alert = Aviso · active = Vigente · card = blanco, para ir sobre un fondo de color.
const TONE = { ink: 'bg-main', brand: 'bg-brand', alert: 'bg-warning', active: 'bg-success', card: 'bg-on-brand' } as const;
// La pista `ink` dentro de una fila con hover (`group`) pasa a `card` para no perderse.
const TRACK = { ink: 'bg-surface transition-colors duration-300 group-hover:bg-card', brand: 'bg-brand/15', alert: 'bg-warning/15', active: 'bg-success/15', card: 'bg-on-brand/15' } as const;
const SIZE = { sm: 'h-2', md: 'h-4' } as const;

export const ProgressBar = ({ value, tone = 'ink', size = 'sm', label, className }: TProgressBarProps) => (
  <div
    role="progressbar"
    aria-label={label}
    aria-valuenow={Math.round(value)}
    aria-valuemin={0}
    aria-valuemax={100}
    className={cn('overflow-hidden rounded-full', SIZE[size], TRACK[tone], className)}
  >
    <div className={cn('h-full rounded-full', TONE[tone])} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
  </div>
);
