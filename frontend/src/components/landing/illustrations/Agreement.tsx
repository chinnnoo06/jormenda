import { HiOutlineCheck, HiOutlinePencil } from 'react-icons/hi2';
import { Face } from '@/components/landing/illustrations/Face';
import { appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

// La hora original, la corregida y la respuesta del trabajador. La cifra se limita con `cqw` para caber en celular.
export const Agreement = () => {
  const { ref, step } = useLoop(...LOOP.agreement);
  return (
    <div ref={ref} className="flex w-full flex-col gap-[1.6em]">
      <p className="flex items-baseline gap-[0.25em] text-[min(5.6em,17cqw)] leading-none font-semibold tracking-tight tabular-nums">
        <span className={cn('transition-colors duration-300', step > 0 && 'text-secondary line-through decoration-[0.06em]')}>17:04</span>
        <span className={cn('text-brand', appear(step > 0))}>17:30</span>
      </p>
      <div className="flex flex-col gap-[0.8em]">
        <p className={cn('flex w-fit items-center gap-[0.9em] rounded-xl bg-surface p-[0.8em] pr-[1.4em] leading-snug', appear(step > 1))}>
          <span className="flex size-[2.8em] shrink-0 items-center justify-center rounded-full bg-main text-on-brand">
            <HiOutlinePencil aria-hidden="true" className="size-[1.2em]" />
          </span>
          <span>
            <b className="block font-medium">Administración, 9:12</b>
            La descarga terminó más tarde.
          </span>
        </p>
        <p className={cn('flex w-fit items-center gap-[0.9em] self-end rounded-xl bg-success/15 p-[0.8em] pr-[1.4em] leading-snug', appear(step > 2))}>
          <Face who="luis" className="size-[2.8em]" />
          <span>
            <b className="block font-medium">Luis Hernández, 9:40</b>
            Acepto el cambio.
          </span>
          <span className="ml-[0.4em] flex size-[1.8em] shrink-0 items-center justify-center rounded-full bg-success text-on-brand">
            <HiOutlineCheck aria-hidden="true" className="size-[1.1em]" />
          </span>
        </p>
      </div>
    </div>
  );
};
