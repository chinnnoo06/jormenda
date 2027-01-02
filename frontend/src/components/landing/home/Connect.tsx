import { motion } from 'framer-motion';
import { HiOutlineArrowLeft, HiOutlineArrowRight } from 'react-icons/hi2';
import { Messages } from '@/components/landing/illustrations/Messages';
import { Notice } from '@/components/landing/illustrations/Notice';
import { SameView } from '@/components/landing/illustrations/SameView';
import { IconButton } from '@/components/landing/ui/buttons/IconButton';
import { Dots } from '@/components/landing/ui/Dots';
import { Photo } from '@/components/landing/ui/Photo';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { SwipeHint } from '@/components/landing/ui/SwipeHint';
import { useStepCarousel } from '@/hooks/landing/useStepCarousel';
import { cn } from '@/utils/cn';
import { CONNECT_STEPS } from '@/utils/data/landing/connect';
import { STEP_IN, STEP_OUT } from '@/utils/motion/connect';

// Lo que pasa en Jormenda mientras tanto, encima de cada foto.
const OVERLAYS = [
  <Notice key="notice" who="jorge" text={['Entrada registrada', 'Jorge Ramírez, 7:00']} />,
  <Messages key="messages" a="Corregimos tu salida del martes: 17:30. ¿Estás de acuerdo?" b="Sí, acepto el cambio" />,
  <SameView key="same" />,
];

export const Connect = () => {
  const { section, track, active, progress, pause, actions } = useStepCarousel({ count: CONNECT_STEPS.length });

  return (
    <section ref={section} id="como-se-usa" className="mt-24 lg:mt-32">
      <div {...pause.touch} className="relative isolate h-[60svh] min-h-140 overflow-hidden sm:aspect-square sm:h-auto lg:aspect-auto lg:h-screen">
        <div ref={track} onScroll={actions.onScroll} className="scrollbar-none absolute inset-0 flex snap-x snap-mandatory overflow-x-auto lg:block lg:snap-none lg:overflow-hidden">
          {CONNECT_STEPS.map((step, i) => (
            <div
              key={step.title}
              className={cn(
                'relative size-full shrink-0 snap-start overflow-hidden lg:absolute lg:inset-0 lg:transition-opacity lg:duration-300',
                i === active ? 'lg:z-10 lg:animate-landing-reveal' : 'lg:opacity-0',
              )}
            >
              <Photo name={step.image} />
            </div>
          ))}
        </div>

        <span className="pointer-events-none absolute inset-0 z-20 bg-linear-to-t from-main/80 via-main/30 to-transparent lg:bg-linear-to-r lg:from-main/70 lg:via-main/30 lg:to-main/5" />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 mx-auto flex w-full max-w-[1600px] justify-end px-4 py-24 lg:items-center lg:px-8 lg:py-32">
          <div key={active} className="text-xs lg:mr-24 lg:text-xl">
            {OVERLAYS[active]}
          </div>
        </div>

        <div className="pointer-events-none relative z-30 mx-auto flex h-full w-full max-w-[1600px] flex-col justify-end px-4 py-24 lg:px-8 lg:py-32">
          <div {...pause.hover} {...pause.focus} className="lg:pointer-events-auto lg:w-5/12">
            <Reveal className="flex flex-col gap-4">
              <div className="pointer-events-auto flex items-center gap-4 lg:hidden">
                <Dots count={CONNECT_STEPS.length} active={active} onSelect={actions.go} label="Seleccionar paso" progress={progress} />
                <SwipeHint className="text-on-brand" />
              </div>
              <div className="pointer-events-auto flex items-center gap-2 max-lg:hidden">
                <div role="tablist" aria-label="Pasos" className="flex gap-2">
                  {CONNECT_STEPS.map((step, i) => (
                    <button
                      key={step.title}
                      type="button"
                      role="tab"
                      id={`step-tab-${i}`}
                      aria-selected={i === active}
                      aria-controls={`step-panel-${i}`}
                      onClick={() => actions.go(i)}
                      className={cn(
                        'relative flex size-8 cursor-pointer items-center justify-center rounded-3xl border text-xs font-medium text-on-brand outline-none transition-colors duration-300 lg:size-9 lg:text-sm',
                        i === active ? 'border-brand bg-brand' : 'border-on-brand/30 hover:bg-card/10 focus-visible:bg-card/10',
                      )}
                    >
                      {i + 1}
                      {i === active && (
                        <svg viewBox="0 0 40 40" aria-hidden="true" className="absolute inset-0 size-full fill-none stroke-on-brand stroke-2">
                          <rect x="1" y="1" width="38" height="38" rx="11" className="opacity-30" />
                          <motion.rect x="1" y="1" width="38" height="38" rx="11" style={{ pathLength: progress }} />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
                <IconButton size="md" aria-label="Paso anterior" onClick={() => actions.move(-1)}>
                  <HiOutlineArrowLeft />
                </IconButton>
                <IconButton size="md" aria-label="Paso siguiente" onClick={() => actions.move(1)}>
                  <HiOutlineArrowRight />
                </IconButton>
              </div>

              <div className="grid">
                {CONNECT_STEPS.map((step, i) => (
                  <div
                    key={step.title}
                    role="tabpanel"
                    id={`step-panel-${i}`}
                    aria-labelledby={`step-tab-${i}`}
                    className={cn('col-start-1 row-start-1 flex flex-col gap-4', i !== active && 'invisible')}
                  >
                    <div className="overflow-hidden">
                      <motion.div
                        initial={false}
                        animate={i === active ? { y: ['60%', '0%'], opacity: [0, 1] } : { opacity: 0 }}
                        transition={i === active ? STEP_IN : STEP_OUT}
                      >
                        <SectionTitle tone="light">{step.title}</SectionTitle>
                      </motion.div>
                    </div>
                    <p className="text-base text-on-brand/80 lg:text-lg">{step.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
