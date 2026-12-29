import { type CSSProperties, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { Art } from '@/components/landing/art/Art';
import { H2 } from '@/components/landing/ui/styles';
import type { TArtCard } from '@/types/landing/sections';
import { cn } from '@/utils/cn';

/** Pasos que avanzan con el scroll mientras el bloque queda fijo. En móvil, lista normal. */
export function Timeline({ title, steps }: { title: string; steps: TArtCard[] }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.min(steps.length - 1, Math.floor(p * steps.length))));
  return (
    <section ref={ref} style={{ '--n': steps.length } as CSSProperties} className="relative mt-96 md:mt-160 lg:h-[calc(100vh+var(--n)*45vh)]">
      <div className="landing-shell flex flex-col gap-40 lg:sticky lg:top-0 lg:h-screen lg:justify-center lg:gap-50 lg:pt-100">
        <h2 className={H2}>{title}</h2>
        <div aria-hidden="true" className="relative h-[42vh] overflow-hidden rounded-landing-card bg-linear-to-br from-landing-badge to-landing-lilac max-lg:hidden">
          {steps.map((s, i) => (
            <div key={s.title} className={cn('absolute inset-0 flex items-center justify-center text-[clamp(10px,1.75vh,calc(1.7*var(--landing-rem)))] transition-all duration-600', i === active ? 'opacity-100' : i < active ? '-translate-y-60 opacity-0' : 'translate-y-60 opacity-0')}><Art name={s.art} /></div>
          ))}
        </div>
        <ol className="grid gap-44 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-30">
          {steps.map((s, i) => (
            <li key={s.title} className={cn('relative transition-opacity duration-500', i !== active && 'lg:opacity-35')}>
              <div aria-hidden="true" className="mb-20 flex justify-center overflow-hidden rounded-landing-card-sm bg-linear-to-br from-landing-badge to-landing-lilac py-40 text-[calc(1.2*var(--landing-rem))] lg:hidden"><Art name={s.art} /></div>
              <div className="flex items-center">
                <span className={cn('flex size-40 shrink-0 items-center justify-center rounded-full border text-[calc(1.7*var(--landing-rem))] font-semibold transition-colors duration-500', i <= active ? 'border-landing-brand bg-landing-brand text-white' : 'border-landing-line bg-white', 'max-lg:border-landing-brand max-lg:bg-landing-brand max-lg:text-white')}>{i + 1}</span>
                <span className="ml-14 h-2 flex-1 overflow-hidden rounded-full bg-landing-line max-lg:hidden"><span className={cn('block h-full origin-left bg-landing-brand transition-transform duration-600', i < active ? 'scale-x-100' : 'scale-x-0')} /></span>
              </div>
              <h3 className="mt-16 text-[calc(2.2*var(--landing-rem))]/[1.2] font-semibold lg:text-[calc(2*var(--landing-rem))]/[1.2]">{s.title}</h3>
              <p className="mt-8 text-[calc(1.7*var(--landing-rem))]/[1.45] text-landing-mute-strong lg:text-[calc(1.6*var(--landing-rem))]/[1.4]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
