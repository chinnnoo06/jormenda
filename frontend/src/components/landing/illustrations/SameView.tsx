import { HiOutlineCheck } from 'react-icons/hi2';
import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import { Face } from '@/components/landing/illustrations/Face';
import { appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

// La misma jornada vista por los dos lados.
export const SameView = () => {
  const { ref, step } = useLoop(...LOOP.same);
  return (
    <div ref={ref} className="flex w-[25em] flex-col gap-[0.8em]">
      {(['Lo que ves tú', 'Lo que ve Andrés'] as const).map((title, i) => (
        <div key={title} className={cn('flex items-center gap-[1em] rounded-xl bg-card p-[1.1em] pr-[1.4em] text-left leading-snug text-main shadow-md', i && 'ml-[2.2em]', appear(step > i))}>
          {i ? <Face who="andres" className="size-[3.2em]" /> : <img src={isotipo} alt="" width={52} height={52} className="size-[3.2em] rounded-full" />}
          <span className="flex flex-1 flex-col">
            <span className="text-[0.88em] text-secondary">{title}</span>
            <b className="font-medium">Semana del 11 al 15 ene</b>
          </span>
          <b className="text-[1.7em] font-semibold text-brand tabular-nums">41:40</b>
        </div>
      ))}
      <p className={cn('ml-[2.2em] flex w-fit items-center gap-[0.5em] rounded-xl bg-success px-[1.1em] py-[0.6em] font-medium text-on-brand', appear(step > 2))}>
        <HiOutlineCheck aria-hidden="true" className="size-[1.2em]" />
        Las mismas horas
      </p>
    </div>
  );
};
