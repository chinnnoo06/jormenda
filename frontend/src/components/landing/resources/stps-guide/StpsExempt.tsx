import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { STPS_EXEMPT } from '@/utils/data/landing/stpsGuide';
import { fadeUpScale } from '@/utils/motion/reveal';

// Quién queda fuera del registro electrónico (disposición Quinta), en una caja oscura.
export const StpsExempt = () => (
  <section id="excepciones" className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
    <Reveal variants={fadeUpScale} className="flex flex-col gap-8 rounded-3xl bg-main p-6 text-on-brand lg:flex-row lg:gap-24 lg:p-12">
      <div className="flex min-w-0 flex-col gap-4 lg:w-5/12">
        <SectionTitle tone="light">Quién queda fuera</SectionTitle>
        <p className="text-base text-on-brand/80 lg:text-lg">Pueden llevar el registro de forma voluntaria. Los límites de jornada, los descansos, las horas extra y la obligación de conservar documentos les siguen aplicando.</p>
      </div>
      <ul className="min-w-0 gap-x-8 text-sm sm:columns-2 lg:w-7/12 lg:text-base">
        {STPS_EXEMPT.map((item) => (
          <li key={item} className="break-inside-avoid border-t border-on-brand/30 py-4">{item}</li>
        ))}
      </ul>
    </Reveal>
    <p className="text-sm text-secondary lg:text-base">Disposición Quinta, en resumen. Revisa el texto oficial para tu actividad.</p>
  </section>
);
