import { Card } from '@/components/landing/illustrations/Card';
import { Chip } from '@/components/landing/illustrations/Chip';
import { ART_FIGURE_MD, ART_SMALL, appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import type { TMarkState } from '@/types/landing/art';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

// Una hora que se corrige: la original queda tachada y el trabajador responde.
export const CorrectionCard = ({ className, end = 'Aceptada' }: { className?: string; end?: TMarkState }) => {
  const { ref, step } = useLoop(LOOP.correction);
  return (
    <Card ref={ref} title="Salida del martes" className={cn('w-[20em]', className)}>
      <div className="flex flex-col gap-[1em]">
        <p className={cn('flex items-baseline gap-[0.25em]', ART_FIGURE_MD)}>
          <span className={cn('transition-all duration-300', step > 0 && 'text-[0.6em] font-normal text-secondary line-through')}>17:04</span>
          <span className={cn('text-brand', appear(step > 0))}>17:30</span>
        </p>
        <p className={cn('text-secondary', ART_SMALL, appear(step > 0))}>«La descarga terminó más tarde»</p>
        <p className="flex h-[2.5em] items-end justify-between border-t border-line">
          <span className={cn('text-secondary', ART_SMALL)}>Trabajador</span>
          {step > 1 && <Chip state={step > 2 ? end : 'Esperando respuesta'} />}
        </p>
      </div>
    </Card>
  );
};
