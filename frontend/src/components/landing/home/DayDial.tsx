import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { Photo } from '@/components/landing/ui/Photo';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import { cn } from '@/utils/cn';
import { DAY } from '@/utils/data/landing/day';
import { formatMinutes } from '@/utils/formatHours';
import { useStickyHeight } from '@/hooks/landing/useStickyHeight';
import { ANGLES, DIAL_SPRING, LAST, STOPS } from '@/utils/motion/dayDial';

// Una marca cada 15 minutos; cada hora, más larga.
const TICKS = Array.from({ length: 96 }, (_, i) => i);

// Reloj de 24 horas que gira con el scroll; en el centro, quien trabaja a esa hora. La franja oscura va de lado a lado con el
// padding de las secciones de otro color por fuera del contenido; el contenido se queda fijo mientras se recorre la sección:
// mide lo mismo que su contenido y su `top` lo centra en la pantalla debajo del header (88 px), con el alto que mide
// `useStickyHeight`. Así al entrar y al salir el espacio es justo el padding, y mientras gira queda centrado.
export const DayDial = () => {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const content = useStickyHeight<HTMLDivElement>();
  const { scrollYProgress } = useScroll({ target: root, offset: ['start center', 'end center'] });
  const rotate = useSpring(useTransform(scrollYProgress, STOPS, ANGLES), DIAL_SPRING);
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.min(LAST, Math.floor(p * DAY.length))));

  return (
    <section id="un-dia" className="mt-24 bg-main py-24 text-on-brand lg:mt-32 lg:py-32">
      <div ref={root} className="mx-auto h-[210vh] w-full max-w-[1600px] px-4 lg:px-8">
        <div ref={content} className="sticky top-[max(5.5rem,calc((100svh+5.5rem-var(--h,0px))/2))] flex flex-col gap-8 lg:flex-row lg:items-center">
          <Reveal className="flex min-w-0 flex-col gap-8 text-center lg:w-1/2 lg:text-left">
            <div className="flex flex-col gap-4">
              <SectionTitle size="card" as="h2" tone="light" highlight="en México">
                Un día de trabajo
              </SectionTitle>
              <ol className="grid">
                {DAY.map((d, i) => (
                  <li
                    key={d.at}
                    className={cn(
                      'col-start-1 row-start-1 flex flex-col items-center gap-4 transition duration-300 ease-landing-tab lg:items-start',
                      i === active ? 'delay-150' : 'opacity-0',
                      i < active && '-translate-y-8',
                      i > active && 'translate-y-8',
                    )}
                  >
                    <p className="text-7xl leading-none font-semibold tracking-tight tabular-nums lg:text-[10rem] xl:text-[12rem]">{formatMinutes(Math.round(d.at * 60))}</p>
                    <SectionTitle as="h3" tone="light">
                      {d.title}
                    </SectionTitle>
                    <p className="max-w-xl text-xl font-medium text-on-brand/80 lg:text-2xl">{d.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <p className="hidden text-base lg:block">
              Así queremos que se lleve la jornada. <UnderlineLink href="/nosotros">Conócenos</UnderlineLink>
            </p>
          </Reveal>

          <div aria-hidden="true" className="relative isolate mx-auto aspect-square w-[min(100%,40svh)] shrink-0 sm:w-[min(100%,50svh)] lg:w-[min(50%,calc(100svh-11.5rem))]">
            <motion.svg viewBox="0 0 1000 1000" style={{ rotate }} className="absolute inset-0 size-full">
              {TICKS.map((i) => (
                <line
                  key={i}
                  x1="500"
                  x2="500"
                  y1={i % 4 ? 26 : 10}
                  y2="46"
                  transform={`rotate(${i * 3.75} 500 500)`}
                  stroke="currentColor"
                  strokeWidth={i % 4 ? 3 : 5}
                  strokeLinecap="round"
                  opacity={i % 4 ? 0.35 : 0.8}
                />
              ))}
              {TICKS.filter((i) => i % 8 === 0).map((i) => (
                <text key={i} x="500" y="130" transform={`rotate(${i * 3.75} 500 500)`} textAnchor="middle" fill="currentColor" fontSize="72" fontWeight="600">
                  {i / 4}
                </text>
              ))}
            </motion.svg>
            <span className="absolute top-0 left-1/2 z-10 h-[4.8%] w-2 -translate-x-1/2 rounded-full bg-brand" />
            <div className="absolute inset-[15%] overflow-hidden rounded-full">
              {DAY.map((d, i) => (
                <div key={d.at} style={{ clipPath: `circle(${i <= active ? 150 : 0}% at 50% 0%)` }} className="absolute inset-0 transition-[clip-path] duration-700 ease-landing-tab">
                  <Photo name={d.photo} sizes="(max-width: 1023px) 80vw, 45vw" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
