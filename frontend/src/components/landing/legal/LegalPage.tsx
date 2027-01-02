import type { ReactNode } from 'react';
import { RevealOnLoad } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { fadeUp } from '@/utils/motion/reveal';

type TLegalPageProps = {
  eyebrow: string;
  title: string;
  highlight: string;
  updated: string;
  intro: ReactNode;
  children: ReactNode;
};

// Las páginas legales (aviso, términos y créditos): título, fecha de actualización, una entrada y sus bloques (`LegalBlock`).
// Sin `CtaBreaker`: se leen al registrarse o activar la cuenta, así que esta es la última sección y lleva el margen antes del pie.
export const LegalPage = ({ eyebrow, title, highlight, updated, intro, children }: TLegalPageProps) => (
  <section id="contenido" className="mx-auto mt-12 mb-24 w-full max-w-[1600px] px-4 lg:mt-20 lg:mb-32 lg:px-8">
    <div className="mx-auto flex max-w-5xl flex-col gap-12">
      <RevealOnLoad variants={fadeUp} className="flex flex-col items-start gap-6">
        <div className="flex flex-col items-start gap-4">
          <p className="text-sm font-medium text-brand lg:text-base">{eyebrow}</p>
          <SectionTitle size="hero" signed highlight={highlight}>
            {title}
          </SectionTitle>
          <p className="text-sm text-secondary lg:text-base">Última actualización: {updated}</p>
        </div>
        <div className="text-base text-secondary lg:text-lg">{intro}</div>
      </RevealOnLoad>
      {children}
    </div>
  </section>
);
