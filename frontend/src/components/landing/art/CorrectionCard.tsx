import { Card } from '@/components/landing/art/Card';
import { Chip } from '@/components/landing/art/Chip';
import { dim } from '@/components/landing/art/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import type { TMarkState } from '@/types/landing/art';
import { cn } from '@/utils/cn';

export function CorrectionCard({ className, end = 'Aceptada' }: { className?: string; end?: TMarkState }) {
  const { ref, step } = useLoop(4, 1100);
  return (
    <Card ref={ref} title="Salida del martes" className={cn('w-[20em]', className)}>
      <p className="flex items-baseline gap-[0.35em] text-[2.7em] leading-none font-semibold tracking-[-0.02em]">
        <span className={cn('transition-all duration-500', step > 0 && 'text-[0.65em] font-normal text-landing-mute line-through')}>17:04</span>
        <span className={cn('text-landing-brand', dim(step > 0))}>17:30</span>
      </p>
      <p className={cn('mt-[0.8em] text-[0.9em] text-landing-mute-strong', dim(step > 0))}>«La descarga terminó más tarde»</p>
      <p className="mt-[1em] flex min-h-[2.9em] items-center justify-between border-t border-landing-hairline pt-[0.9em]">
        <span className="text-[0.9em] text-landing-mute-strong">Trabajador</span>
        {step > 1 && <Chip state={step > 2 ? end : 'Por aceptar'} />}
      </p>
    </Card>
  );
}
