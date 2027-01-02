import { Card } from '@/components/landing/illustrations/Card';
import { ART_SMALL, appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

const ROWS = [['Lun', '8:02', '17:04', '9:02'], ['Mar', '7:58', '17:30*', '9:32'], ['Mié', '8:05', '17:01', '8:56']];

// El reporte se arma renglón por renglón, con la hora corregida marcada.
export const ReportCard = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(LOOP.report);
  return (
    <Card ref={ref} title="Reporte de jornada" tag="11 al 15 ene" className={cn('w-[23em]', className)}>
      {ROWS.map((r, i) => (
        <div key={r[0]} className={cn('grid grid-cols-4 border-t border-line py-[0.75em] tabular-nums', appear(step > i))}>
          {r.map((c, k) => <span key={k} className={k === 3 ? 'text-right font-medium' : ''}>{c}</span>)}
        </div>
      ))}
      <p className={cn('mt-[0.5em] text-secondary', ART_SMALL, appear(step > 3))}>* Corregida y aceptada por el trabajador</p>
    </Card>
  );
};
