import { Card } from '@/components/landing/art/Card';
import { dim } from '@/components/landing/art/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';

export function ReportCard({ className }: { className?: string }) {
  const { ref, step } = useLoop(5, 450, 6);
  return (
    <Card ref={ref} title="Reporte de jornada" tag="11 al 15 ene" className={cn('w-[23em]', className)}>
      {[['Lun', '08:02', '17:04', '8:22'], ['Mar', '07:58', '17:30*', '8:52'], ['Mié', '08:05', '17:01', '8:16']].map((r, i) => (
        <div key={r[0]} className={cn('grid grid-cols-4 border-t border-landing-hairline py-[0.65em]', dim(step > i))}>{r.map((c, k) => <span key={k} className={k === 3 ? 'text-right font-semibold text-landing-brand' : ''}>{c}</span>)}</div>
      ))}
      <p className={cn('mt-[0.6em] text-[0.82em] text-landing-mute-strong', dim(step > 3))}>* Corregida y aceptada por el trabajador</p>
    </Card>
  );
}
