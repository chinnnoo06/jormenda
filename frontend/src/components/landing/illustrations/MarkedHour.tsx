import { Card } from '@/components/landing/illustrations/Card';
import { Chip } from '@/components/landing/illustrations/Chip';
import { appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { PEOPLE } from '@/utils/data/landing/art';
import { LOOP } from '@/utils/motion/illustrations';

// Una hora corregida, tal como se ve en el reporte.
export const MarkedHour = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(...LOOP.marked);
  return (
    <Card ref={ref} title={PEOPLE[1]} tag="Jueves 14 ene" className={cn('w-[23em]', className)}>
      <p className="flex items-baseline justify-between">
        <span className="text-secondary">Salida</span>
        <b className="text-[2.4em] leading-none font-semibold text-brand tabular-nums">18:15*</b>
      </p>
      <p className={cn('mt-[1em] border-t border-line pt-[0.8em] text-[0.9em]', appear(step > 0))}>* Antes decía 17:45. Motivo: inventario de cierre.</p>
      <p className={cn('mt-[0.7em]', appear(step > 1))}>
        <Chip state="Aceptada" />
      </p>
    </Card>
  );
};
