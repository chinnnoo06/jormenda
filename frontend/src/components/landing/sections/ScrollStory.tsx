import { type ReactNode, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { useStickyHeight } from '@/hooks/landing/useStickyHeight';
import type { TMarkItem } from '@/types/landing/sections';
import { cn } from '@/utils/cn';
import { STORY_STEP_VH } from '@/utils/motion/scrollStory';

type TScrollStoryProps = {
  id: string;
  title: string;
  highlight?: string;
  steps: TMarkItem[];
  note?: ReactNode;
};

// Franja oscura que se queda fija mientras se baja (la técnica de `DayDial`, sin el reloj): la cifra grande cambia con cada
// paso y, en escritorio, el paso se enciende en la lista de la derecha. En el celular solo se ve el paso activo.
export const ScrollStory = ({ id, title, highlight, steps, note }: TScrollStoryProps) => {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const content = useStickyHeight<HTMLDivElement>();
  const { scrollYProgress } = useScroll({ target: root, offset: ['start center', 'end center'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.min(steps.length - 1, Math.floor(p * steps.length))));

  return (
    <section id={id} className="mt-24 bg-main py-24 text-on-brand lg:mt-32 lg:py-32">
      <div ref={root} style={{ height: `${steps.length * STORY_STEP_VH}vh` }} className="mx-auto w-full max-w-[1600px] px-4 lg:px-8">
        <div ref={content} className="sticky top-[max(5.5rem,calc((100svh+5.5rem-var(--h,0px))/2))] flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-24">
          <Reveal className="flex min-w-0 flex-col gap-8 lg:w-1/2">
            <SectionTitle tone="light" highlight={highlight}>
              {title}
            </SectionTitle>
            <div className="grid">
              {steps.map((step, i) => (
                <div
                  key={step.mark}
                  aria-hidden={i !== active}
                  className={cn(
                    'col-start-1 row-start-1 flex flex-col gap-4 transition duration-300 ease-landing-tab',
                    i === active ? 'delay-150' : 'opacity-0',
                    i < active && '-translate-y-8',
                    i > active && 'translate-y-8',
                  )}
                >
                  <p className="text-6xl leading-none font-semibold tracking-tight text-brand tabular-nums lg:text-8xl xl:text-9xl">{step.mark}</p>
                  <div className="flex flex-col gap-2 lg:hidden">
                    <SectionTitle size="card" tone="light">{step.title}</SectionTitle>
                    <p className="text-base text-on-brand/80">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <ol className="flex min-w-0 flex-col max-lg:hidden lg:w-1/2">
            {steps.map((step, i) => (
              <li
                key={step.mark}
                className={cn('flex flex-col gap-2 border-l-2 py-4 pl-8 transition duration-300', i === active ? 'border-brand' : 'border-on-brand/20 opacity-40')}
              >
                <SectionTitle size="card" tone="light">{step.title}</SectionTitle>
                <p className="text-lg text-on-brand/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      {note && <p className="mx-auto w-full max-w-[1600px] px-4 pt-8 text-sm text-on-brand/60 lg:px-8 lg:text-base">{note}</p>}
    </section>
  );
};
