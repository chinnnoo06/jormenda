import { LuCheck } from 'react-icons/lu';
import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import { Face } from '@/components/landing/art/Face';
import { dim, FLOAT } from '@/components/landing/art/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';

/** La misma jornada vista por los dos lados. */
export function SameView({ className }: { className?: string }) {
  const { ref, step } = useLoop(4, 900, 5);
  return (
    <div ref={ref} className={cn('flex w-[25em] flex-col gap-[0.8em]', className)}>
      {(['Lo que ves tú', 'Lo que ve Andrés'] as const).map((title, i) => (
        <div key={title} className={cn('flex items-center gap-[1em] rounded-[1.4em] bg-white p-[1.1em] pr-[1.4em] text-left leading-[1.3] text-landing-ink', FLOAT, i && 'ml-[2.2em]', dim(step > i))}>
          {i ? <Face who="andres" className="size-[3.2em]" /> : <img src={isotipo} alt="" width={52} height={52} className="size-[3.2em] rounded-full" />}
          <span className="flex-1"><span className="text-[0.88em] text-landing-mute-strong">{title}</span><b className="block font-semibold">Semana del 11 al 15 ene</b></span>
          <b className="text-[1.7em] font-semibold text-landing-brand tabular-nums">41:40</b>
        </div>
      ))}
      <p className={cn('ml-[2.2em] flex w-fit items-center gap-[0.5em] rounded-full bg-landing-ok px-[1.1em] py-[0.6em] font-semibold text-white', dim(step > 2))}><LuCheck aria-hidden="true" className="size-[1.2em]" strokeWidth={3} />Las mismas horas</p>
    </div>
  );
}
