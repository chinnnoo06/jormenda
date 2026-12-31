import { Card } from '@/components/landing/illustrations/Card';
import { Chip } from '@/components/landing/illustrations/Chip';
import { appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import type { TMarkState } from '@/types/landing/art';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

// Una hora que se corrige: la original queda tachada y el trabajador responde.
export const CorrectionCard = ({ className, end = 'Aceptada' }: { className?: string; end?: TMarkState }) => {
  const { ref, step } = useLoop(...LOOP.correction);
  return (
    <Card ref={ref} title="Salida del martes" className={cn('w-[20em]', className)}>
      <p className="flex items-baseline gap-[0.35em] text-[2.7em] leading-none font-semibold tracking-tight tabular-nums">
        <span className={cn('transition-all duration-300', step > 0 && 'text-[0.65em] font-normal text-secondary line-through')}>17:04</span>
        <span className={cn('text-brand', appear(step > 0))}>17:30</span>
      </p>
      <p className={cn('mt-[0.8em] text-[0.9em] text-secondary', appear(step > 0))}>«La descarga terminó más tarde»</p>
      <p className="mt-[1em] flex min-h-[2.9em] items-center justify-between border-t border-line pt-[0.9em]">
        <span className="text-[0.9em] text-secondary">Trabajador</span>
        {step > 1 && <Chip state={step > 2 ? end : 'Por aceptar'} />}
      </p>
    </Card>
  );
};
