import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { Photo } from '@/components/landing/ui/Photo';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import { cn } from '@/utils/cn';
import { DAY, DAY_TITLE } from '@/utils/data/landing/day';
import { ANGLES, DIAL_SPRING, LAST, STOPS } from '@/utils/motion/dayDial';
import { LANDING_SHELL } from '@/components/landing/ui/styles';

const TICKS = Array.from({ length: 96 }, (_, i) => i);

/** Reloj de 24 horas que gira con el scroll; en el centro, quien trabaja a esa hora. */
export function DayDial() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end end'] });
  const rotate = useSpring(useTransform(scrollYProgress, STOPS, ANGLES), DIAL_SPRING);
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.min(LAST, Math.floor(p * DAY.length))));

  return (
    <section ref={root} id="un-dia" className="relative mt-24 h-[210vh] bg-main text-on-brand md:mt-50">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className={cn(LANDING_SHELL, 'flex h-full flex-col justify-center gap-6 pt-22.5 pb-4 md:grid md:grid-cols-12 md:items-center md:gap-10 md:pt-25 md:pb-7.5')}>
          <div className="md:col-span-6">
            <h2 className="text-[17px]/[1.3] font-medium text-brand md:text-[24px]/[1.3]">{DAY_TITLE}</h2>
            <ol className="mt-3.5 grid md:mt-7.5">
              {DAY.map((d, i) => (
                <li key={d.time} className={cn('col-start-1 row-start-1 transition duration-500 ease-landing-tab', i === active ? 'delay-150' : 'opacity-0', i < active && '-translate-y-7.5', i > active && 'translate-y-7.5')}>
                  <p className="text-[length:min(96px,24vw,12svh)]/[0.95] font-semibold tracking-[-0.04em] tabular-nums md:text-[min(200px,30vh)]/[0.92]">{d.time}</p>
                  <h3 className="mt-3.5 text-[28px]/[1.1] font-semibold tracking-[-0.02em] md:mt-8.5 md:text-[52px]/[1.08]">{d.title}</h3>
                  <p className="mt-2 max-w-120 text-[17px]/[1.4] text-on-brand/80 md:mt-4 md:text-[22px]/[1.4]">{d.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8.5 text-[18px]/[1.3] max-md:hidden">Así queremos que se lleve la jornada. <UnderlineLink href="/nosotros">Conócenos</UnderlineLink></p>
          </div>
          <div aria-hidden="true" className="relative mx-auto aspect-square w-[min(100%,44svh)] shrink-0 md:col-span-6 md:w-[min(100%,80svh)]">
            <motion.svg viewBox="0 0 1000 1000" style={{ rotate }} className="absolute inset-0 size-full">
              {TICKS.map((i) => (
                <line key={i} x1="500" x2="500" y1={i % 4 ? 26 : 10} y2="46" transform={`rotate(${i * 3.75} 500 500)`} stroke="currentColor" strokeWidth={i % 4 ? 3 : 5} strokeLinecap="round" opacity={i % 4 ? 0.35 : 0.8} />
              ))}
              {TICKS.filter((i) => i % 8 === 0).map((i) => (
                <text key={i} x="500" y="100" transform={`rotate(${i * 3.75} 500 500)`} textAnchor="middle" fill="currentColor" fontSize="38" fontWeight="600">{i / 4}</text>
              ))}
            </motion.svg>
            <span className="absolute top-0 left-1/2 z-2 h-[4.8%] w-1.5 -translate-x-1/2 rounded-full bg-brand md:w-2" />
            <div className="absolute inset-[13%] overflow-hidden rounded-full">
              {DAY.map((d, i) => (
                <div key={d.time} style={{ clipPath: `circle(${i <= active ? 150 : 0}% at 50% 0%)` }} className="absolute inset-0 transition-[clip-path] duration-900 ease-landing-tab"><Photo name={d.photo} sizes="(max-width: 767px) 80vw, 45vw" eager /></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
