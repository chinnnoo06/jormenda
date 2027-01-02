import { HiOutlineCheck } from 'react-icons/hi2';
import isotipo from '@/assets/media/jormenda-isotipo-color.svg';
import { Face } from '@/components/landing/illustrations/Face';
import { ART_FIGURE_SM, ART_RADIUS, ART_SMALL, appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

// La misma jornada vista por los dos lados.
export const SameView = () => {
  const { ref, step } = useLoop(LOOP.same);
  return (
    <div ref={ref} className="flex w-[25em] flex-col gap-[0.75em]">
      {(['Lo que ves tú', 'Lo que ve Andrés'] as const).map((title, i) => (
        <div key={title} className={cn('flex items-center gap-[1em] border border-line bg-card p-[1em] pr-[1.5em] text-left leading-snug text-main shadow-md', ART_RADIUS, i && 'ml-[2em]', appear(step > i))}>
          {i ? <Face who="andres" className="size-[3em]" /> : <img src={isotipo} alt="" width={52} height={52} className="size-[3em] rounded-full" />}
          <span className="flex flex-1 flex-col gap-[0.25em]">
            <span className={cn('text-secondary', ART_SMALL)}>{title}</span>
            <b className="leading-none font-medium">Semana del 11 al 15 ene</b>
          </span>
          <b className={cn('text-brand', ART_FIGURE_SM)}>41:40</b>
        </div>
      ))}
      <p className={cn('ml-[2em] flex w-fit items-center gap-[0.5em] bg-success px-[1em] py-[0.5em] font-medium text-on-brand', ART_RADIUS, appear(step > 2))}>
        <HiOutlineCheck aria-hidden="true" className="size-[1.25em]" />
        Las mismas horas
      </p>
    </div>
  );
};
