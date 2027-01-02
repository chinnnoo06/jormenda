import { type CSSProperties, useEffect, useRef } from 'react';
import { HiOutlineCheck } from 'react-icons/hi2';
import { Face } from '@/components/landing/illustrations/Face';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { cn } from '@/utils/cn';
import { DAY_FROM, DAY_HOURS, DAY_TO, SHIFTS } from '@/utils/data/landing/dayBoard';
import { formatMinutes } from '@/utils/formatHours';
import { after, DAY_MS, DAY_STILL, HOLD_MS, pct, REWIND_MS, span } from '@/utils/motion/dayBoard';
import { fadeUpScale } from '@/utils/motion/reveal';

const TONE = {
  brand: 'bg-brand text-on-brand',
  main: 'bg-main text-on-brand',
  brandHover: 'bg-brand-hover text-on-brand',
  soft: 'bg-brand/15 text-brand',
} as const;

// El día de una empresa: avanza la hora y crece el turno de cada persona. La hora va en la variable `--t` del tablero
// (no en el estado), así cada cuadro solo cambia CSS y no vuelve a pintar el componente. Es la sección que sigue a la portada.
export const DayBoard = () => {
  const root = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let last = 0;
    let elapsed = DAY_MS * 0.5;
    const tick = (time: number) => {
      elapsed = (elapsed + Math.min(50, time - (last || time))) % (DAY_MS + HOLD_MS + REWIND_MS);
      last = time;
      const back = Math.max(0, (elapsed - DAY_MS - HOLD_MS) / REWIND_MS);
      const p = back ? 1 - back * back * (3 - 2 * back) : Math.min(1, elapsed / DAY_MS);
      const t = DAY_FROM + p * (DAY_TO - DAY_FROM);
      el.style.setProperty('--t', t.toFixed(3));
      if (clock.current) clock.current.textContent = formatMinutes(Math.floor(t * 12) * 5);
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (e.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="turnos" className="mx-auto mt-24 w-full max-w-[1600px] px-4 lg:mt-32 lg:px-8">
      <Reveal variants={fadeUpScale} className="flex flex-col gap-8 rounded-3xl bg-card p-6 lg:p-12">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <SectionTitle>Turnos de hoy en tu empresa</SectionTitle>
        <span className="text-sm font-medium text-secondary lg:text-base">Hora del día, de 5:00 a 21:00 h</span>
      </div>
    <div ref={root} aria-hidden="true" style={{ '--t': DAY_STILL } as CSSProperties} className="flex flex-col gap-2">
      <div className="relative">
        <div className="relative h-10 text-xs leading-none font-medium text-secondary lg:h-16 lg:text-sm">
          {DAY_HOURS.map((h, i) => (
            <span key={h} style={{ left: pct(h) }} className={cn('absolute top-2 -translate-x-1/2 lg:top-4', i % 2 && 'max-lg:hidden')}>{h}:00</span>
          ))}
        </div>
        {DAY_HOURS.map((h) => <span key={h} style={{ left: pct(h) }} className="absolute top-10 bottom-0 w-px bg-line lg:top-16" />)}
        <div className="relative flex flex-col gap-4 pt-2">
          {SHIFTS.map((s) => (
            <div key={s.role} className="relative h-12 lg:h-16">
              <div style={{ left: pct(s.in), width: span(s.in, s.out), opacity: after(s.in - 0.1) }} className={cn('absolute inset-y-0 flex min-w-12 items-center rounded-3xl lg:min-w-16', TONE[s.tone])}>
                <span className="absolute inset-y-0 right-12 left-0 flex items-center gap-2 overflow-hidden pl-4 text-sm leading-none font-medium whitespace-nowrap lg:right-16 lg:pl-6 lg:text-base">
                  {s.role}<span className="opacity-75 max-lg:hidden">{formatMinutes(Math.round(s.in * 60))}</span>
                </span>
                <span className="absolute inset-y-1 right-1 aspect-square">
                  <Face who={s.who} className="size-full" />
                  <span style={{ scale: after(s.out) }} className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full bg-success text-on-brand ring-2 ring-card lg:size-6">
                    <HiOutlineCheck aria-hidden="true" className="size-3 stroke-3 lg:size-4" />
                  </span>
                </span>
                <span style={{ opacity: after(s.out) }} className="absolute left-full ml-2 text-xs leading-none font-medium whitespace-nowrap text-main lg:ml-4 lg:text-sm">{formatMinutes(Math.round(s.out * 60))}</span>
              </div>
              {/* `--face`: el ancho de la foto al final del turno, para que las rayas del descanso no la tapen. */}
              <div
                style={{ left: pct(s.pause[0]), width: `clamp(0px, calc((var(--t) - ${s.pause[0]}) / ${DAY_TO - DAY_FROM} * 100% - var(--face)), ${((s.pause[1] - s.pause[0]) / (DAY_TO - DAY_FROM)) * 100}%)` }}
                className="absolute inset-y-0 bg-card/40 bg-[repeating-linear-gradient(115deg,transparent_0_5px,color-mix(in_oklab,var(--color-card)_65%,transparent)_5px_8px)] [--face:48px] lg:[--face:64px]"
              />
            </div>
          ))}
        </div>
        <div style={{ left: `calc((var(--t) - ${DAY_FROM}) / ${DAY_TO - DAY_FROM} * 100%)` }} className="absolute top-0 -bottom-2 z-10 w-0">
          <span className="absolute inset-y-0 -left-px w-0.5 rounded-full bg-brand" />
          <span ref={clock} className="absolute top-0 left-0 -translate-x-1/2 rounded-3xl bg-brand p-2 text-sm leading-none font-medium text-on-brand tabular-nums lg:px-4 lg:py-2 lg:text-base">{formatMinutes(Math.round(DAY_STILL * 60))}</span>
        </div>
      </div>
    </div>
      </Reveal>
    </section>
  );
};
