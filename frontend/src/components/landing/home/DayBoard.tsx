import { type CSSProperties, useEffect, useRef } from 'react';
import { LuCheck } from 'react-icons/lu';
import { Face } from '@/components/landing/art/Face';
import { cn } from '@/utils/cn';
import { DAY_FROM, DAY_HOURS, DAY_STILL, DAY_TO, SHIFTS } from '@/utils/data/landing/dayBoard';
import { after, hhmm, pct, span } from '@/utils/landing/dayBoard';
import { DAY_MS, HOLD_MS, REWIND_MS } from '@/utils/motion/dayBoard';

/** El día de una empresa: avanza la hora y crece el turno de cada persona. */
export function DayBoard() {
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
      if (clock.current) clock.current.textContent = hhmm(Math.floor(t * 12) / 12);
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
    <div ref={root} id="hero-dia" aria-hidden="true" style={{ '--t': DAY_STILL } as CSSProperties} className="rounded-landing-card-sm bg-white px-16 pt-20 pb-24 md:rounded-landing-card md:px-60 md:pt-44 md:pb-60">
        <p className="mb-6 flex flex-wrap items-baseline justify-between gap-x-20 text-[calc(1.6*var(--landing-rem))]/[1.3] font-semibold md:text-[calc(2.2*var(--landing-rem))]/[1.3]">Turnos de hoy en tu empresa<span className="text-[calc(1.3*var(--landing-rem))] font-medium text-landing-mute-strong md:text-[calc(1.6*var(--landing-rem))]">Hora del día, de 5:00 a 21:00 h</span></p>
        <div className="relative">
          <div className="relative h-44 text-[calc(1.2*var(--landing-rem))]/none font-medium text-landing-mute-strong md:h-66 md:text-[calc(1.6*var(--landing-rem))]/none">
            {DAY_HOURS.map((h, i) => (
              <span key={h} style={{ left: pct(h) }} className={cn('absolute top-10 -translate-x-1/2 md:top-14', i % 2 && 'max-md:hidden')}>{h}:00</span>
            ))}
          </div>
          {DAY_HOURS.map((h) => <span key={h} style={{ left: pct(h) }} className="absolute top-44 bottom-0 w-px bg-landing-hairline md:top-66" />)}
          <div className="relative flex flex-col gap-10 pt-6 md:gap-12 md:pt-8">
            {SHIFTS.map((s) => (
              <div key={s.role} className="relative h-46 md:h-68">
                <div style={{ left: pct(s.in), width: span(s.in, s.out), opacity: after(s.in - 0.1) }} className={cn('absolute inset-y-0 flex min-w-46 items-center rounded-full md:min-w-68', s.tone)}>
                  <span className="absolute inset-y-0 right-46 left-0 flex items-center overflow-hidden pl-16 text-[calc(1.3*var(--landing-rem))]/none font-semibold whitespace-nowrap md:right-68 md:pl-26 md:text-[calc(1.9*var(--landing-rem))]/none">
                    {s.role}<span className="ml-12 font-medium opacity-75 max-md:hidden">{hhmm(s.in)}</span>
                  </span>
                  <span className="absolute top-4 right-4 bottom-4 aspect-square md:top-5 md:right-5 md:bottom-5">
                    <Face who={s.who} className="size-full" />
                    <span style={{ scale: after(s.out) }} className="absolute -right-4 -bottom-4 flex size-20 items-center justify-center rounded-full bg-landing-ok text-white ring-2 ring-white md:-right-6 md:-bottom-4 md:size-28"><LuCheck aria-hidden="true" className="size-12 md:size-16" strokeWidth={3.2} /></span>
                  </span>
                  <span style={{ opacity: after(s.out) }} className="absolute left-full ml-10 text-[calc(1.2*var(--landing-rem))]/[1.2] font-semibold whitespace-nowrap text-landing-ink md:ml-16 md:text-[calc(1.6*var(--landing-rem))]/[1.2]">{hhmm(s.out)}</span>
                </div>
                <div style={{ left: pct(s.pause[0]), width: `clamp(0px, calc((var(--t) - ${s.pause[0]}) / ${DAY_TO - DAY_FROM} * 100% - var(--cara)), ${((s.pause[1] - s.pause[0]) / (DAY_TO - DAY_FROM)) * 100}%)` }} className="absolute inset-y-0 bg-white/40 bg-[repeating-linear-gradient(115deg,transparent_0_calc(0.5*var(--landing-rem)),rgb(255_255_255/0.65)_calc(0.5*var(--landing-rem))_calc(0.8*var(--landing-rem)))] [--cara:calc(4.6*var(--landing-rem))] md:[--cara:calc(6.8*var(--landing-rem))]" />
              </div>
            ))}
          </div>
          <div style={{ left: `calc((var(--t) - ${DAY_FROM}) / ${DAY_TO - DAY_FROM} * 100%)` }} className="absolute top-0 -bottom-10 z-2 w-0">
            <span className="absolute inset-y-0 -left-px w-2 rounded-full bg-landing-brand" />
            <span ref={clock} className="absolute top-0 left-0 -translate-x-1/2 rounded-full bg-landing-brand px-10 py-8 text-[calc(1.3*var(--landing-rem))]/none font-semibold text-white tabular-nums md:px-18 md:py-12 md:text-[calc(2*var(--landing-rem))]/none">{hhmm(DAY_STILL)}</span>
          </div>
        </div>
    </div>
  );
}
