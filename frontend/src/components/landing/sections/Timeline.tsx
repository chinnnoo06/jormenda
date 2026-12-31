import { type CSSProperties, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { Art } from '@/components/landing/illustrations/Art';
import { H2, LANDING_SHELL } from '@/components/landing/ui/styles';
import type { TArtCard } from '@/types/landing/sections';
import { cn } from '@/utils/cn';

/** Pasos que avanzan con el scroll mientras el bloque queda fijo. En móvil, lista normal. */
export function Timeline({ title, steps }: { title: string; steps: TArtCard[] }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.min(steps.length - 1, Math.floor(p * steps.length))));
  return (
    <section ref={ref} style={{ '--n': steps.length } as CSSProperties} className="relative mt-24 md:mt-40 lg:h-[calc(100vh+var(--n)*45vh)]">
      <div className={cn(LANDING_SHELL, 'flex flex-col gap-10 lg:sticky lg:top-0 lg:h-screen lg:justify-center lg:gap-12.5 lg:pt-25')}>
        <h2 className={H2}>{title}</h2>
        <div aria-hidden="true" className="relative h-[42vh] overflow-hidden rounded-landing-card bg-linear-to-br from-brand/15 to-brand/10 max-lg:hidden">
          {steps.map((s, i) => (
            <div key={s.title} className={cn('absolute inset-0 flex items-center justify-center text-[clamp(10px,1.75vh,17px)] transition-all duration-600', i === active ? 'opacity-100' : i < active ? '-translate-y-15 opacity-0' : 'translate-y-15 opacity-0')}><Art name={s.art} /></div>
          ))}
        </div>
        <ol className="grid gap-11 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-7.5">
          {steps.map((s, i) => (
            <li key={s.title} className={cn('relative transition-opacity duration-500', i !== active && 'lg:opacity-35')}>
              <div aria-hidden="true" className="mb-5 flex justify-center overflow-hidden rounded-landing-card-sm bg-linear-to-br from-brand/15 to-brand/10 py-10 text-[12px] lg:hidden"><Art name={s.art} /></div>
              <div className="flex items-center">
                <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-full border text-[17px] font-semibold transition-colors duration-500', i <= active ? 'border-brand bg-brand text-on-brand' : 'border-line bg-card', 'max-lg:border-brand max-lg:bg-brand max-lg:text-on-brand')}>{i + 1}</span>
                <span className="ml-3.5 h-0.5 flex-1 overflow-hidden rounded-full bg-line max-lg:hidden"><span className={cn('block h-full origin-left bg-brand transition-transform duration-600', i < active ? 'scale-x-100' : 'scale-x-0')} /></span>
              </div>
              <h3 className="mt-4 text-[22px]/[1.2] font-semibold lg:text-[20px]/[1.2]">{s.title}</h3>
              <p className="mt-2 text-[17px]/[1.45] text-secondary lg:text-[16px]/[1.4]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
