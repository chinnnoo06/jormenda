import type { CSSProperties } from 'react';
import { DealCard } from '@/components/landing/illustrations/DealCard';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Photo } from '@/components/landing/ui/Photo';
import { Reveal } from '@/components/landing/ui/Reveal';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { POWER_PARALLAX } from '@/utils/motion/power';

export const Power = () => {
  return (
    <section id="prueba" className="mx-auto mt-24 w-full max-w-[1700px] px-4 lg:mt-32 lg:px-8">
      <ScrollVar className="flex flex-col-reverse gap-8 lg:flex-row lg:items-center">
        <div className="relative isolate min-w-0 lg:w-7/12">
          <div className="relative aspect-4/5 overflow-hidden rounded-xl lg:-ml-[max(2rem,calc((100vw-1700px)/2+2rem))] lg:w-[calc(100%+max(2rem,calc((100vw-1700px)/2+2rem)))] lg:rounded-l-none">
            <Photo name="barista" alt="Trabajador de una cafetería preparando café" sizes="(max-width: 1023px) 100vw, 58vw" />
          </div>
          <div aria-hidden="true" className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 text-xs lg:right-12 lg:bottom-12 lg:left-auto lg:translate-none lg:text-xl">
            <DealCard />
          </div>
        </div>

        <div style={{ '--parallax': POWER_PARALLAX } as CSSProperties} className="min-w-0 lg:w-5/12 lg:transform-(--parallax)">
          <Reveal className="flex flex-col items-start gap-8">
            <div className="flex flex-col gap-4">
              <SectionTitle size="hero" as="h2" highlight="sirve como prueba">Descubre por qué</SectionTitle>
              <p className="max-w-xl text-xl font-medium text-secondary lg:text-2xl">
                <strong className="font-medium text-main">La ley le da valor pleno al registro si se acredita que los dos lo acordaron.</strong> Jormenda construye ese acuerdo desde el primer día.
              </p>
            </div>
            <LinkButton href="/sirve-como-prueba" variant="dark">Saber más</LinkButton>
          </Reveal>
        </div>
      </ScrollVar>
    </section>
  );
};
