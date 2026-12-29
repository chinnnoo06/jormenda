import { Card } from '@/components/landing/art/Card';
import { Chip } from '@/components/landing/art/Chip';
import { dim } from '@/components/landing/art/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { PEOPLE } from '@/utils/data/landing/art';

/** Una hora corregida, tal como se ve en el reporte. */
export function MarkedHour({ className }: { className?: string }) {
  const { ref, step } = useLoop(3, 900, 4);
  return (
    <Card ref={ref} title={PEOPLE[1]} tag="Jueves 14 ene" className={cn('w-[23em]', className)}>
      <p className="flex items-baseline justify-between"><span className="text-landing-mute-strong">Salida</span><b className="text-[2.4em] leading-none font-semibold text-landing-brand">18:15*</b></p>
      <p className={cn('mt-[1em] border-t border-landing-hairline pt-[0.8em] text-[0.9em]', dim(step > 0))}>* Antes decía 17:45. Motivo: inventario de cierre.</p>
      <p className={cn('mt-[0.7em]', dim(step > 1))}><Chip state="Aceptada" /></p>
    </Card>
  );
}
