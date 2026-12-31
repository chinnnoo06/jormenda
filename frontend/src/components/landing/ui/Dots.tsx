import { type MotionValue, motion } from 'framer-motion';
import { cn } from '@/utils/cn';

type TDotsProps = {
  count: number;
  active: number;
  onSelect: (i: number) => void;
  label: string;
  progress?: MotionValue<number>;
  className?: string;
};

// Puntos para elegir una pieza de un carrusel. Con `progress` (avance automático), el activo se alarga y se va llenando.
export const Dots = ({ count, active, onSelect, label, progress, className }: TDotsProps) => (
  <div role="group" aria-label={label} className={cn('flex items-center gap-4', className)}>
    {Array.from({ length: count }, (_, i) => (
      <button
        key={i}
        type="button"
        aria-current={i === active}
        aria-label={`Mostrar ${i + 1} de ${count}`}
        onClick={() => onSelect(i)}
        className={cn(
          'relative h-2 cursor-pointer overflow-hidden rounded-full outline-none transition-[background-color,transform,width] duration-300',
          i !== active && 'w-2 bg-line hover:bg-secondary focus-visible:bg-secondary',
          i === active && (progress ? 'w-6 bg-line' : 'w-2 scale-120 bg-brand'),
        )}
      >
        {i === active && progress && <motion.span aria-hidden="true" className="absolute inset-0 origin-left rounded-full bg-brand" style={{ scaleX: progress }} />}
      </button>
    ))}
  </div>
);
