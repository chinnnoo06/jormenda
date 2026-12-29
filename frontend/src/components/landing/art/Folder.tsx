import { LuFileText } from 'react-icons/lu';
import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';

/** Carpeta con hojas que se asoman. */
export function Folder({ className }: { className?: string }) {
  const { ref, step } = useLoop(4, 700, 3);
  return (
    <div ref={ref} aria-hidden="true" className={cn('relative h-[19em] w-[21em]', className)}>
      <span className="absolute inset-x-0 bottom-0 h-[13em] rounded-[1.6em] bg-landing-brand-hover" />
      {/* El recorte inferior evita que las hojas guardadas asomen por debajo de la carpeta. */}
      <span className="absolute inset-x-0 -top-[0.5em] bottom-0 overflow-hidden rounded-b-[1.6em]">
        {['Reporte semanal', 'Correcciones', 'Jornadas'].map((t, i) => (
          <span
            key={t}
            style={{ bottom: `${5.4 + (2 - i) * 2.3}em`, transform: step > i ? 'none' : `translateY(${4.7 + (2 - i) * 2.3}em)` }}
            className={cn('absolute flex h-[9em] items-start justify-between rounded-[1em] bg-white p-[0.8em] font-semibold text-landing-ink outline outline-landing-ink/8 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]', ['inset-x-[2.2em]', 'inset-x-[1.6em]', 'inset-x-[1em]'][i])}
          >
            {t}<LuFileText aria-hidden="true" className="size-[1.1em] text-landing-brand" />
          </span>
        ))}
      </span>
      <span className="absolute inset-x-0 bottom-0 flex h-[10em] flex-col justify-end rounded-[1.6em] bg-landing-brand p-[1.5em] text-white shadow-[0_-0.4em_1.2em_rgba(33,26,28,0.14)] before:absolute before:top-[-1.1em] before:left-0 before:h-[3em] before:w-[8.5em] before:rounded-t-[1.4em] before:bg-landing-brand">
        <b className="relative text-[1.7em] leading-none font-semibold">Enero 2027</b>
        <span className="relative mt-[0.4em] opacity-85">Mes registrado</span>
        <img src={isotipo} alt="" width={48} height={48} className="absolute right-[1.2em] bottom-[1.2em] size-[2.8em] rounded-[0.7em] outline outline-white/35" />
      </span>
    </div>
  );
}
