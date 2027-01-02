import { Card } from '@/components/landing/illustrations/Card';
import { Chip } from '@/components/landing/illustrations/Chip';
import { ART_FIGURE_MD, ART_SMALL, appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { PEOPLE } from '@/utils/data/landing/art';
import { LOOP } from '@/utils/motion/illustrations';

// Una hora corregida, tal como se ve en el reporte.
export const MarkedHour = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(LOOP.marked);
  return (
    <Card ref={ref} title={PEOPLE[1]} tag="Jueves 14 ene" className={cn('w-[23em]', className)}>
      <div className="flex flex-col gap-[1em]">
        <p className="flex items-baseline justify-between">
          <span className="text-secondary">Salida</span>
          <b className={cn('text-brand', ART_FIGURE_MD)}>18:15*</b>
        </p>
        <p className={cn('border-t border-line pt-[1em]', ART_SMALL, appear(step > 0))}>* Antes decía 17:45. Motivo: inventario de cierre.</p>
        <p className={appear(step > 1)}>
          <Chip state="Aceptada" />
        </p>
      </div>
    </Card>
  );
};
