import { Art } from '@/components/landing/illustrations/Art';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import type { TArtName } from '@/types/landing/art';
import type { TCta } from '@/types/landing/sections';

type TPhotoBandProps = {
  id?: string;
  photo: string;
  alt: string;
  title: string;
  text: string;
  art: TArtName;
  cta?: TCta;
};

// Franja de lado a lado con una sola foto (como `Connect` del inicio, sin el carrusel): el texto abajo a la izquierda
// y una pieza del producto a la derecha. La foto se mueve un poco con el scroll.
export const PhotoBand = ({ id = 'franja', photo, alt, title, text, art, cta }: TPhotoBandProps) => (
  <section id={id} className="mt-24 lg:mt-32">
    <ScrollVar offset={['start end', 'end start']} className="relative isolate h-[60svh] min-h-140 overflow-hidden sm:aspect-square sm:h-auto lg:aspect-auto lg:h-screen">
      <div className="absolute inset-x-0 top-[-8%] -z-10 h-[116%] transform-[translateY(calc(-6%+12%*var(--p,0)))] motion-reduce:transform-none">
        <Photo name={photo} alt={alt} />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-main/80 via-main/30 to-transparent lg:bg-linear-to-r lg:from-main/70 lg:via-main/30 lg:to-main/5" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto flex w-full max-w-[1600px] justify-end px-4 py-24 lg:items-center lg:px-8 lg:py-32">
        <div className="text-xs lg:mr-24 lg:text-base">
          <Art name={art} />
        </div>
      </div>

      <div className="relative mx-auto flex h-full w-full max-w-[1600px] flex-col justify-end px-4 py-24 lg:px-8 lg:py-32">
        <div className="flex flex-col items-start gap-8 lg:w-5/12">
          <div className="flex flex-col gap-4">
            <SectionTitle tone="light">{title}</SectionTitle>
            <p className="text-base text-on-brand/80 lg:text-lg">{text}</p>
          </div>
          {cta && <LinkButton href={cta[1]} variant="light">{cta[0]}</LinkButton>}
        </div>
      </div>
    </ScrollVar>
  </section>
);
