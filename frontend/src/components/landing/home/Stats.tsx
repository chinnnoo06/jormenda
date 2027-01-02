import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import { cn } from '@/utils/cn';
import { SOURCE_LFT, WEEK } from '@/utils/data/landing/law';
import { squareDelay, statsInView } from '@/utils/motion/stats';
import { fadeUpScale } from '@/utils/motion/reveal';

const FULL = WEEK[0].hours;
const LAST = WEEK[WEEK.length - 1].hours;

// La semana en cuadros, uno por hora: cada año se apagan dos más.
export const Stats = () => {
  const grid = useRef<HTMLUListElement>(null);
  const seen = useInView(grid, statsInView);

  return (
    <section id="semana" className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-4 px-4 lg:mt-32 lg:px-8">
      <Reveal variants={fadeUpScale} className="flex flex-col gap-8 rounded-3xl bg-main p-6 text-on-brand lg:p-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <SectionTitle tone="light" className="min-w-0 lg:w-7/12">{`La semana baja de ${FULL} a ${LAST} horas`}</SectionTitle>
          <p className="min-w-0 text-xl font-medium text-balance text-on-brand/80 lg:w-5/12 lg:text-end lg:text-2xl">
            Cada cuadro es una hora de trabajo. Conforme baja el límite, las horas de más pesan más: <strong className="font-medium text-on-brand">conviene tenerlas claras.</strong>
          </p>
        </div>
        <ul ref={grid} className="grid gap-4 lg:grid-cols-5">
          {WEEK.map((w, y) => (
            <li key={w.year} className="flex items-center gap-4 lg:flex-col lg:items-stretch">
              <p className="flex w-24 shrink-0 flex-col lg:w-auto">
                <span className="text-sm font-medium text-on-brand/80 lg:text-base">{w.year}</span>
                <span className="text-4xl font-semibold tracking-tight tabular-nums lg:text-6xl">
                  {w.hours}
                  <span className="ml-1 text-lg font-medium tracking-normal lg:text-2xl">h</span>
                </span>
              </p>
              {/* Cuadros `rounded-sm`: con `rounded-3xl` se verían como círculos (como la casilla de `Checkbox`). */}
              <span aria-hidden="true" className="grid flex-1 grid-cols-12 gap-1 lg:grid-cols-6">
                {Array.from({ length: FULL }, (_, i) => {
                  const off = i >= w.hours;
                  return (
                    <span
                      key={i}
                      style={{ transitionDelay: off ? squareDelay(y, i, w.hours) : undefined }}
                      className={cn(
                        'aspect-square rounded-sm transition duration-300',
                        off && seen ? 'scale-80 bg-transparent inset-ring-1 inset-ring-on-brand/35' : off ? 'bg-brand/50' : 'bg-brand',
                      )}
                    />
                  );
                })}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
      <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-baseline">
        <p className="text-base lg:text-lg">
          ¿Quieres llegar con tiempo? <UnderlineLink href="/contacto">Hablemos.</UnderlineLink>
        </p>
        <p className="text-sm text-secondary lg:text-base">{SOURCE_LFT}</p>
      </div>
    </section>
  );
};
