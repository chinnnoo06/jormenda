import { type CSSProperties, type ReactNode, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { ArtFit } from '@/components/landing/illustrations/ArtFit';
import { SectionHeader } from '@/components/landing/ui/SectionHeader';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import type { TArtCard } from '@/types/landing/sections';
import { cn } from '@/utils/cn';
import { activeStep, timelineOnScroll } from '@/utils/motion/timeline';

type TTimelineProps = {
  id?: string;
  title: string;
  text?: ReactNode;
  steps: TArtCard[];
};

const COLS: Record<number, string> = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5' };

// En una pantalla de escritorio alta (`tall`) el bloque queda fijo bajo el header y cada tramo de scroll enciende el paso siguiente
// (la sección mide una pantalla más 45svh por paso). En el celular o en una pantalla baja, donde la ilustración fija no cabría,
// es una lista normal, cada paso con su ilustración.
export const Timeline = ({ id = 'pasos', title, text, steps }: TTimelineProps) => {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: timelineOnScroll.offset });
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(activeStep(p, steps.length)));

  return (
    <section id={id} ref={ref} style={{ '--n': steps.length } as CSSProperties} className="relative mt-24 lg:mt-32 tall:h-[calc(100svh+var(--n)*45svh)]">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:px-8 tall:sticky tall:top-22 tall:h-[calc(100svh-5.5rem)] tall:py-8">
        <SectionHeader title={title} text={text} layout="split" />
        <div aria-hidden="true" className="relative min-h-0 flex-1 overflow-hidden rounded-3xl hidden bg-linear-to-br from-brand/15 to-brand/10 tall:block">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={cn(
                'absolute inset-0 transition-all duration-300',
                i === active ? 'opacity-100' : i < active ? '-translate-y-16 opacity-0' : 'translate-y-16 opacity-0',
              )}
            >
              <ArtFit name={step.art} max="16px" />
            </div>
          ))}
        </div>
        <ol className={cn('grid gap-12 lg:gap-8', COLS[steps.length])}>
          {steps.map((step, i) => (
            <li key={step.title} className={cn('flex flex-col gap-4 transition-opacity duration-300', i !== active && 'tall:opacity-40')}>
              <div aria-hidden="true" className="relative h-80 overflow-hidden rounded-3xl bg-linear-to-br from-brand/15 to-brand/10 tall:hidden">
                <ArtFit name={step.art} max="12px" />
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={cn(
                    'flex size-10 shrink-0 items-center justify-center rounded-full border text-base font-semibold transition-colors duration-300 lg:text-lg',
                    'border-brand bg-brand text-on-brand',
                    i > active && 'tall:border-line tall:bg-card tall:text-main',
                  )}
                >
                  {i + 1}
                </span>
                <span aria-hidden="true" className="h-0.5 flex-1 overflow-hidden hidden rounded-full bg-line tall:block">
                  <span className={cn('block h-full origin-left bg-brand transition-transform duration-300', i < active ? 'scale-x-100' : 'scale-x-0')} />
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <SectionTitle size="card">{step.title}</SectionTitle>
                <p className="text-sm text-secondary lg:text-base">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
