import { LuCheck, LuPenLine } from 'react-icons/lu';
import { Face } from '@/components/landing/art/Face';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';

/** La hora original, la corregida y la respuesta del trabajador. */
export function Agreement() {
  const { ref, step } = useLoop(4, 1200, 2);
  const show = (on: boolean) => cn('transition duration-500', !on && 'translate-y-[0.6em] opacity-0');
  return (
    <div ref={ref} className="w-full">
      <p className="flex items-baseline gap-[0.25em] text-[min(5.6em,17cqw)] leading-none font-semibold tracking-[-0.04em] tabular-nums">
        <span className={cn('transition-colors duration-500', step > 0 && 'text-landing-nav-off line-through decoration-[0.06em]')}>17:04</span>
        <span className={cn('text-landing-brand', show(step > 0))}>17:30</span>
      </p>
      <div className="mt-[1.6em] flex flex-col gap-[0.8em]">
        <p className={cn('flex w-fit items-center gap-[0.9em] rounded-[1.4em] bg-landing-icon-bg p-[0.8em] pr-[1.4em] leading-[1.3]', show(step > 1))}>
          <span className="flex size-[2.8em] shrink-0 items-center justify-center rounded-full bg-landing-ink text-white"><LuPenLine aria-hidden="true" className="size-[1.2em]" /></span>
          <span><b className="block font-semibold">Administración, 09:12</b>La descarga terminó más tarde.</span>
        </p>
        <p className={cn('flex w-fit items-center gap-[0.9em] self-end rounded-[1.4em] bg-landing-ok-bg p-[0.8em] pr-[1.4em] leading-[1.3]', show(step > 2))}>
          <Face who="luis" className="size-[2.8em]" />
          <span><b className="block font-semibold">Luis Hernández, 09:40</b>Acepto el cambio.</span>
          <span className="ml-[0.4em] flex size-[1.8em] shrink-0 items-center justify-center rounded-full bg-landing-ok text-white"><LuCheck aria-hidden="true" className="size-[1.1em]" strokeWidth={3} /></span>
        </p>
      </div>
    </div>
  );
}
