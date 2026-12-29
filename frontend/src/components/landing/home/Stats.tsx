import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { UnderlineLink } from '@/components/landing/ui/UnderlineLink';
import { cn } from '@/utils/cn';
import { SOURCE_LFT, WEEK } from '@/utils/data/landing/law';

const FULL = WEEK[0].hours;

/** La semana en cuadros, uno por hora: cada año se apagan dos más. */
export function Stats() {
  const grid = useRef<HTMLUListElement>(null);
  const seen = useInView(grid, { once: true, amount: 0.35 });
  return (
    <section id="semana" className="landing-shell mt-16 md:mt-40">
      <div className="rounded-landing-card-sm bg-landing-ink px-22 py-40 text-white md:rounded-landing-card md:p-80">
        <div className="mb-40 grid gap-14 md:mb-80 md:grid-cols-12 md:items-end md:gap-40">
          <h2 className="text-[calc(3.4*var(--landing-rem))]/[1.05] font-semibold tracking-[-0.02em] md:col-span-7 md:text-[calc(7.2*var(--landing-rem))]/[1]">La semana baja <br />de {FULL} a {WEEK[WEEK.length - 1].hours} horas</h2>
          <p className="text-[calc(1.7*var(--landing-rem))]/[1.4] text-white/80 md:col-span-5 md:text-[calc(2.2*var(--landing-rem))]/[1.4]">Cada cuadro es una hora de trabajo. Conforme baja el límite, las horas de más pesan más: conviene tenerlas claras.</p>
        </div>
        <ul ref={grid} className="grid gap-26 md:grid-cols-5 md:gap-40">
          {WEEK.map((w, y) => (
            <li key={w.year} className="grid grid-cols-[calc(9*var(--landing-rem))_1fr] items-center gap-16 md:block">
              <p className="md:mb-26">
                <span className="block text-[calc(1.4*var(--landing-rem))]/[1.2] font-medium text-white/80 md:text-[calc(1.9*var(--landing-rem))]/[1.2]">{w.year}</span>
                <span className="text-[calc(4*var(--landing-rem))]/[1.1] font-semibold tracking-[-0.02em] tabular-nums md:text-[calc(7.6*var(--landing-rem))]/[1.05]">{w.hours}<span className="ml-4 text-[calc(1.8*var(--landing-rem))] font-medium tracking-normal md:text-[calc(2.6*var(--landing-rem))]">h</span></span>
              </p>
              <span aria-hidden="true" className="grid grid-cols-12 gap-4 md:grid-cols-6 md:gap-8">
                {Array.from({ length: FULL }, (_, i) => {
                  const off = i >= w.hours;
                  return <span key={i} style={{ transitionDelay: off ? `${300 + y * 220 + (i - w.hours) * 70}ms` : undefined }} className={cn('aspect-square rounded-[calc(0.4*var(--landing-rem))] transition duration-500 md:rounded-[calc(0.8*var(--landing-rem))]', off && seen ? 'scale-80 bg-transparent inset-ring-1 inset-ring-white/35' : off ? 'bg-landing-sun' : 'bg-landing-brand')} />;
                })}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-24 flex flex-col justify-between gap-10 text-[calc(1.6*var(--landing-rem))]/[1.3] md:mt-34 md:flex-row md:text-[calc(2*var(--landing-rem))]/[1.3]">
        <span>¿Quieres llegar con tiempo? <UnderlineLink href="/contacto">Hablemos.</UnderlineLink></span>
        <span className="text-[calc(1.3*var(--landing-rem))] text-landing-mute-strong md:text-[calc(1.5*var(--landing-rem))]">{SOURCE_LFT}</span>
      </p>
    </section>
  );
}
