import { DayBoard } from '@/components/landing/home/hero/DayBoard';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Reveal, RevealOnLoad } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { fadeUp, fadeUpScale } from '@/utils/motion/reveal';

export const Hero = () => {
  return (
    <section id="hero" className="mx-auto mt-12 flex w-full max-w-[1700px] flex-col gap-24 px-4 lg:mt-32 lg:gap-32 lg:px-8">
      <RevealOnLoad variants={fadeUp} className="mx-auto flex max-w-7xl flex-col items-start gap-8 md:items-center md:text-center">
        <div className="flex flex-col items-start gap-4 md:items-center">
          <p className="text-sm font-medium text-brand lg:text-base">Registro electrónico de jornada</p>
          <SectionTitle size="hero" signed highlight="valor de prueba">
            La forma más simple de registrar la jornada de tu gente con
          </SectionTitle>
          <p className="max-w-3xl text-base text-balance text-secondary lg:text-lg">
            Entrada, descansos y salida desde el celular. Si una hora se corrige, queda escrito quién, cuándo y si el trabajador
            estuvo de acuerdo.
          </p>
        </div>
        <div className="flex w-full flex-col gap-4 small:w-auto small:flex-row">
          <LinkButton href={TRIAL_HREF} width="responsive">{TRIAL_CTA}</LinkButton>
          <LinkButton href="/demo" variant="dark" width="responsive">Ver demo</LinkButton>
        </div>
      </RevealOnLoad>
      <Reveal variants={fadeUpScale}>
        <DayBoard />
      </Reveal>
    </section>
  );
};
