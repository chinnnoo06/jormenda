import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { CALENDAR_IN_JORMENDA } from '@/utils/data/landing/holidayCalendar';
import { fadeUpScale } from '@/utils/motion/reveal';

// Cómo trata la app los festivos (no los calcula), en una caja oscura, igual que «Quién queda fuera» de la guía.
export const HolidaysInJormenda = () => (
  <section id="jormenda" className="mx-auto mt-24 w-full max-w-[1600px] px-4 lg:mt-32 lg:px-8">
    <Reveal variants={fadeUpScale} className="flex flex-col gap-8 rounded-3xl bg-main p-6 text-on-brand lg:flex-row lg:gap-24 lg:p-12">
      <div className="flex min-w-0 flex-col gap-4 lg:w-5/12">
        <SectionTitle tone="light">Los festivos en Jormenda</SectionTitle>
        <p className="text-base text-on-brand/80 lg:text-lg">Jormenda no calcula los días de descanso obligatorio. Cada empresa decide quién descansa y quién cubre, así que la app los trata así.</p>
      </div>
      <dl className="flex min-w-0 flex-col lg:w-7/12">
        {CALENDAR_IN_JORMENDA.map(([title, text]) => (
          <div key={title} className="flex flex-col gap-1 border-t border-on-brand/30 py-6">
            <dt className="text-base font-semibold lg:text-lg">{title}</dt>
            <dd className="text-sm text-on-brand/80 lg:text-base">{text}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  </section>
);
