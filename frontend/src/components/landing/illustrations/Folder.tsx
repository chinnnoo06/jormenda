import { HiOutlineDocumentText } from 'react-icons/hi2';
import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import { ART_FIGURE_SM, ART_RADIUS } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

const SHEETS = ['Reporte semanal', 'Correcciones', 'Jornadas'];
const INSET = ['inset-x-[2em]', 'inset-x-[1.5em]', 'inset-x-[1em]'];

// Carpeta con hojas que se asoman.
export const Folder = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(LOOP.folder);
  return (
    <div ref={ref} aria-hidden="true" className={cn('relative h-[19em] w-[21em]', className)}>
      <span className={cn('absolute inset-x-0 bottom-0 h-[13em] bg-brand-hover', ART_RADIUS)} />
      {/* El recorte inferior evita que las hojas guardadas asomen por debajo de la carpeta. */}
      <span className="absolute inset-x-0 -top-[0.5em] bottom-0 overflow-hidden rounded-b-[0.85em]">
        {SHEETS.map((t, i) => (
          <span
            key={t}
            style={{ bottom: `${5.4 + (2 - i) * 2.3}em`, transform: step > i ? 'none' : `translateY(${4.7 + (2 - i) * 2.3}em)` }}
            // Las hojas suben en 700 ms: a 300 ms saltan en lugar de asomarse.
            className={cn('absolute flex h-[9em] items-start justify-between border border-line bg-card p-[1em] font-medium text-main transition-transform duration-700 ease-landing-tab', ART_RADIUS, INSET[i])}
          >
            {t}
            <HiOutlineDocumentText aria-hidden="true" className="size-[1.25em] text-brand" />
          </span>
        ))}
      </span>
      <span className={cn('absolute inset-x-0 bottom-0 flex h-[10em] flex-col justify-end gap-[0.5em] bg-brand p-[1.5em] text-on-brand shadow-md before:absolute before:top-[-1em] before:left-0 before:h-[3em] before:w-[8.5em] before:rounded-t-[0.85em] before:bg-brand', ART_RADIUS)}>
        <b className={cn('relative', ART_FIGURE_SM)}>Enero 2027</b>
        <span className="relative text-on-brand/80">Mes registrado</span>
        <img src={isotipo} alt="" width={48} height={48} className={cn('absolute right-[1.25em] bottom-[1.25em] size-[2.75em] border border-on-brand/30', ART_RADIUS)} />
      </span>
    </div>
  );
};
