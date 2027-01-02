import { HiOutlineCheck, HiOutlinePencil } from 'react-icons/hi2';
import { Face } from '@/components/landing/illustrations/Face';
import { ART_RADIUS, appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

// La hora original, la corregida y la respuesta del trabajador. La cifra se limita con `cqw` para caber en celular.
export const Agreement = () => {
  const { ref, step } = useLoop(LOOP.agreement);
  return (
    <div ref={ref} className="flex w-full flex-col gap-[1.5em]">
      <p className="flex items-baseline gap-[0.25em] text-[min(5.6em,17cqw)] leading-none font-bold tracking-tight tabular-nums">
        <span className={cn('transition-colors duration-300', step > 0 && 'text-secondary line-through decoration-[0.06em]')}>17:04</span>
        <span className={cn('text-brand', appear(step > 0))}>17:30</span>
      </p>
      <div className="flex flex-col gap-[0.75em]">
        <p className={cn('flex w-fit items-center gap-[1em] bg-surface p-[0.75em] pr-[1.5em] leading-snug', ART_RADIUS, appear(step > 1))}>
          <span className="flex size-[2.75em] shrink-0 items-center justify-center rounded-full bg-main text-on-brand">
            <HiOutlinePencil aria-hidden="true" className="size-[1.25em]" />
          </span>
          <span>
            <b className="block font-medium">Administración, 9:12</b>
            La descarga terminó más tarde.
          </span>
        </p>
        <p className={cn('flex w-fit items-center gap-[1em] self-end bg-success/15 p-[0.75em] pr-[1.5em] leading-snug', ART_RADIUS, appear(step > 2))}>
          <Face who="luis" className="size-[2.75em]" />
          <span>
            <b className="block font-medium">Luis Hernández, 9:40</b>
            Acepto el cambio.
          </span>
          <span className="ml-[0.5em] flex size-[1.75em] shrink-0 items-center justify-center rounded-full bg-success text-on-brand">
            <HiOutlineCheck aria-hidden="true" className="size-[1em]" />
          </span>
        </p>
      </div>
    </div>
  );
};
