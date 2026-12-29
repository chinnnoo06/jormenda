import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion';
import { Messages } from '@/components/landing/art/Messages';
import { Notice } from '@/components/landing/art/Notice';
import { SameView } from '@/components/landing/art/SameView';
import { ArrowIcon } from '@/components/landing/ui/ArrowIcon';
import { Dots } from '@/components/landing/ui/Dots';
import { Photo } from '@/components/landing/ui/Photo';
import { SwipeHint } from '@/components/landing/ui/SwipeHint';
import { useSnapSlider } from '@/hooks/landing/useSnapSlider';
import { cn } from '@/utils/cn';
import { CONNECT_STEPS } from '@/utils/data/landing/connect';
import { STEP_IN, STEP_OUT, STEP_SECONDS } from '@/utils/motion/connect';

/** Lo que pasa en Jormenda mientras tanto, encima de cada foto. */
const OVERLAYS = [
  <Notice key="0" who="jorge" text={['Entrada registrada', 'Jorge Ramírez, 07:00']} />,
  <Messages key="1" a="Corregimos tu salida del martes: 17:30. ¿Estás de acuerdo?" b="Sí, acepto el cambio" />,
  <SameView key="2" />,
];

export function Connect() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { ref: track, go: goTo, onScroll } = useSnapSlider(active, setActive);
  const inView = useInView(section, { amount: 0.3, once: true });
  const still = useReducedMotion();
  const progress = useMotionValue(0);
  const go = useRef(goTo);
  useEffect(() => {
    go.current = goTo;
  });

  // Avance automático cada 6 s, con el anillo del paso como indicador. En móvil
  // el anillo no se ve y no avanza solo.
  useEffect(() => {
    progress.set(0);
    if (!inView || still || matchMedia('(max-width: 767px)').matches) return;
    const run = animate(progress, 1, {
      duration: STEP_SECONDS,
      ease: 'linear',
      onComplete: () => go.current((active + 1) % CONNECT_STEPS.length),
    });
    return () => run.stop();
  }, [active, inView, still, progress]);

  const move = (d: number) => goTo((active + d + CONNECT_STEPS.length) % CONNECT_STEPS.length);
  const arrow =
    'flex size-32 items-center justify-center rounded-full border border-white/40 text-white transition-colors duration-300 landing-hover:border-landing-brand landing-hover:bg-landing-brand';

  return (
    <section
      ref={section}
      id="como-se-usa"
      className="relative mt-96 flex flex-col-reverse gap-24 md:mt-200 md:h-screen md:overflow-x-clip"
    >
      <div className="relative aspect-[375/271] md:absolute md:inset-x-[calc(-8*var(--landing-rem))] md:inset-y-0 md:aspect-auto">
        <div className="pointer-events-none absolute inset-0 z-2 bg-linear-to-r from-black/65 via-black/25 to-black/5" />
        <div
          ref={track}
          onScroll={onScroll}
          className="landing-no-scrollbar max-md:absolute max-md:inset-0 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:overflow-x-scroll"
        >
          {CONNECT_STEPS.map((s, i) => (
            <div
              key={s.title}
              className={cn(
                'relative size-full overflow-hidden max-md:shrink-0 max-md:snap-start md:absolute md:inset-0 md:transition-opacity md:duration-300',
                i === active ? 'md:z-1 md:animate-landing-reveal' : 'md:opacity-0',
              )}
            >
              <Photo name={s.image} />
            </div>
          ))}
        </div>
        <div key={active} aria-hidden="true" className="pointer-events-none absolute top-1/2 right-16 z-2 -translate-y-1/2 text-[calc(1.05*var(--landing-rem))] md:top-[46%] md:right-[13%] md:text-[calc(1.9*var(--landing-rem))]">{OVERLAYS[active]}</div>
      </div>
      <div className="order-first mx-15 mt-19 flex items-center gap-20 md:hidden">
        <Dots count={CONNECT_STEPS.length} active={active} onSelect={goTo} label="Seleccionar paso" />
        <SwipeHint className="h-84" />
      </div>
      <div className="relative landing-shell h-full md:landing-cols md:items-end md:pt-100 md:pb-120">
        <div className="z-3 contents flex-col gap-40 md:col-span-4 md:flex md:min-h-[40vh]">
          <div className="flex items-center gap-12 max-md:hidden">
            <div role="tablist" aria-label="Pasos" className="flex gap-12">
              {CONNECT_STEPS.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  id={`step-tab-${i}`}
                  data-ss-step={i}
                  aria-selected={i === active}
                  aria-controls={`step-panel-${i}`}
                  onClick={() => goTo(i)}
                  className={cn(
                    'relative flex size-32 items-center justify-center rounded-full border text-[calc(1.4*var(--landing-rem))] font-extrabold text-white transition-colors duration-200',
                    i === active ? 'border-landing-brand bg-landing-brand' : 'border-white/40 landing-hover:border-white/70',
                  )}
                >
                  {i + 1}
                  {i === active && (
                    <svg viewBox="0 0 40 40" aria-hidden="true" className="absolute -inset-4 size-[calc(100%+calc(0.8*var(--landing-rem)))] -rotate-90 fill-none stroke-white stroke-2">
                      <circle cx="20" cy="20" r="19" className="opacity-25" />
                      <motion.circle cx="20" cy="20" r="19" style={{ pathLength: progress }} />
                    </svg>
                  )}
                </button>
              ))}
            </div>
            <button type="button" data-ss-prev aria-label="Paso anterior" onClick={() => move(-1)} className={arrow}>
              <ArrowIcon name="flecha-larga" className="h-10 w-14 rotate-180" />
            </button>
            <button type="button" data-ss-next aria-label="Paso siguiente" onClick={() => move(1)} className={arrow}>
              <ArrowIcon name="flecha-larga" className="h-10 w-14" />
            </button>
          </div>
          <div className="grid md:pb-40">
            {CONNECT_STEPS.map((s, i) => (
              <div
                key={s.title}
                role="tabpanel"
                id={`step-panel-${i}`}
                aria-labelledby={`step-tab-${i}`}
                className={cn('col-start-1 row-start-1 flex flex-col gap-16 md:text-white', i !== active && 'invisible')}
              >
                <h2 className="overflow-hidden pb-[0.1em] -mb-[0.1em] text-[calc(2.8*var(--landing-rem))]/[1.14] font-semibold tracking-[-0.02em] md:text-[calc(5.2*var(--landing-rem))]/[1.08]">
                  <motion.span
                    className="block"
                    initial={false}
                    animate={i === active ? { y: ['60%', '0%'], opacity: [0, 1] } : { opacity: 0 }}
                    transition={i === active ? STEP_IN : STEP_OUT}
                  >
                    {s.title}
                  </motion.span>
                </h2>
                <p className="text-[calc(2*var(--landing-rem))]/[1.4] font-medium text-landing-mute-strong md:max-w-4/5 md:text-[calc(2.4*var(--landing-rem))]/[1.33] md:font-normal md:text-white">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
