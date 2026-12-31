import { HiOutlineDocumentText } from 'react-icons/hi2';
import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

const SHEETS = ['Reporte semanal', 'Correcciones', 'Jornadas'];
const INSET = ['inset-x-[2.2em]', 'inset-x-[1.6em]', 'inset-x-[1em]'];

// Carpeta con hojas que se asoman.
export const Folder = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(...LOOP.folder);
  return (
    <div ref={ref} aria-hidden="true" className={cn('relative h-[19em] w-[21em]', className)}>
      <span className="absolute inset-x-0 bottom-0 h-[13em] rounded-xl bg-brand-hover" />
      {/* El recorte inferior evita que las hojas guardadas asomen por debajo de la carpeta. */}
      <span className="absolute inset-x-0 -top-[0.5em] bottom-0 overflow-hidden rounded-b-xl">
        {SHEETS.map((t, i) => (
          <span
            key={t}
            style={{ bottom: `${5.4 + (2 - i) * 2.3}em`, transform: step > i ? 'none' : `translateY(${4.7 + (2 - i) * 2.3}em)` }}
            // Las hojas suben en 700 ms: a 300 ms saltan en lugar de asomarse.
            className={cn('absolute flex h-[9em] items-start justify-between rounded-xl border border-line bg-card p-[0.8em] font-medium text-main transition-transform duration-700 ease-landing-tab', INSET[i])}
          >
            {t}
            <HiOutlineDocumentText aria-hidden="true" className="size-[1.1em] text-brand" />
          </span>
        ))}
      </span>
      <span className="absolute inset-x-0 bottom-0 flex h-[10em] flex-col justify-end rounded-xl bg-brand p-[1.5em] text-on-brand shadow-md before:absolute before:top-[-1.1em] before:left-0 before:h-[3em] before:w-[8.5em] before:rounded-t-xl before:bg-brand">
        <b className="relative text-[1.7em] leading-none font-semibold">Enero 2027</b>
        <span className="relative mt-[0.4em] opacity-85">Mes registrado</span>
        <img src={isotipo} alt="" width={48} height={48} className="absolute right-[1.2em] bottom-[1.2em] size-[2.8em] rounded-xl border border-on-brand/35" />
      </span>
    </div>
  );
};
