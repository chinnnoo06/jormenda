import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import { FLOAT } from '@/components/landing/art/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { REPORT_DAYS } from '@/utils/data/landing/bento';

/** El reporte como hoja, con otra detrás. */
export function ReportSheet() {
  const { ref, step } = useLoop(7, 380, 10);
  return (
    <div ref={ref} className="relative w-[24em]">
      <span className={cn('absolute inset-0 rotate-6 rounded-[1.2em] bg-white/55', FLOAT)} />
      <div className={cn('relative -rotate-2 rounded-[1.2em] bg-white p-[1.6em] text-left leading-[1.35] text-landing-ink', FLOAT)}>
        <div className="flex items-start justify-between">
          <div><b className="block text-[1.25em] leading-[1.2] font-semibold">Registro de jornada</b><span className="text-[0.88em] text-landing-mute-strong">Luis Hernández, enero 2027</span></div>
          <img src={isotipo} alt="" width={36} height={36} className="size-[2.2em]" />
        </div>
        <p className="mt-[1em] grid grid-cols-[1.3fr_1fr_1.1fr_0.8fr] border-b border-landing-ink pb-[0.4em] text-[0.82em] text-landing-mute-strong"><span>Día</span><span>Entrada</span><span>Salida</span><span className="text-right">Total</span></p>
        {REPORT_DAYS.map((r, i) => (
          <p key={r[0]} className={cn('grid grid-cols-[1.3fr_1fr_1.1fr_0.8fr] border-b border-landing-hairline py-[0.5em] tabular-nums transition-opacity duration-400', step > i ? 'opacity-100' : 'opacity-15')}>{r.map((c, k) => <span key={k} className={cn(k === 3 && 'text-right font-semibold text-landing-brand')}>{c}</span>)}</p>
        ))}
        <p className="mt-[0.8em] flex items-center justify-between text-[0.85em]"><span className="text-landing-mute-strong">* Corrección aceptada</span><b className="text-[1.2em] font-semibold">42:10 h</b></p>
      </div>
    </div>
  );
}
