import type { ReactNode } from 'react';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Reveal, RevealOnLoad } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import type { TCta } from '@/types/landing/sections';
import { fadeUp, fadeUpScale } from '@/utils/motion/reveal';

type TCenterHeroProps = {
  id?: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  text: string;
  cta?: TCta;
  more?: TCta;
  children?: ReactNode;
};

// La portada de cada página (también la del inicio): el texto entra al cargar y la pieza de abajo (`children`) al bajar.
export const CenterHero = ({ id = 'portada', eyebrow, title, highlight, text, cta, more, children }: TCenterHeroProps) => (
  <section id={id} className="mx-auto mt-12 flex w-full max-w-[1600px] flex-col gap-24 px-4 lg:mt-20 lg:gap-32 lg:px-8">
    <RevealOnLoad variants={fadeUp} className="mx-auto flex max-w-7xl flex-col items-start gap-8 md:items-center md:text-center">
      <div className="flex flex-col items-start gap-4 md:items-center">
        <p className="text-sm font-medium text-brand lg:text-base">{eyebrow}</p>
        <SectionTitle size="hero" signed highlight={highlight}>{title}</SectionTitle>
        <p className="max-w-3xl text-base text-balance text-secondary lg:text-lg">{text}</p>
      </div>
      {cta && (
        <div className="flex w-full flex-col gap-4 small:w-auto small:flex-row">
          <LinkButton href={cta[1]} width="responsive">{cta[0]}</LinkButton>
          {more && <LinkButton href={more[1]} variant="dark" width="responsive">{more[0]}</LinkButton>}
        </div>
      )}
    </RevealOnLoad>
    {children && <Reveal variants={fadeUpScale}>{children}</Reveal>}
  </section>
);
