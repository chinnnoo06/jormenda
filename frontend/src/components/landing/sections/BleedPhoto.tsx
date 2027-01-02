import type { CSSProperties, ReactNode } from 'react';
import { HiCheck } from 'react-icons/hi2';
import { Art } from '@/components/landing/illustrations/Art';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Photo } from '@/components/landing/ui/Photo';
import { Reveal } from '@/components/landing/ui/Reveal';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import type { TArtName } from '@/types/landing/art';
import type { TCta } from '@/types/landing/sections';
import { cn } from '@/utils/cn';
import { BLEED_PARALLAX } from '@/utils/motion/bleedPhoto';

type TBleedPhotoProps = {
  id: string;
  photo: string;
  alt?: string;
  art?: TArtName;
  title: string;
  highlight?: string;
  text: ReactNode;
  points?: string[];
  cta?: TCta;
  flip?: boolean;
};

// Lo que sale del contenido hasta el borde de la pantalla: el margen de la página, o la mitad de lo que sobra fuera de 1600 px.
// Va en un estilo en línea, así que el `calc` lleva sus espacios (en una clase los pone Tailwind).
const BLEED = 'max(2rem, calc((100vw - 1600px) / 2 + 2rem))';

// Foto pegada al borde de la pantalla (a la izquierda; con `flip`, a la derecha), con una pieza del producto encima y el
// título grande al lado. El texto baja más despacio que la foto. La descripción puede llevar `strong` para lo importante.
export const BleedPhoto = ({ id, photo, alt = '', art, title, highlight, text, points, cta, flip }: TBleedPhotoProps) => (
  <section id={id} className="mx-auto mt-24 w-full max-w-[1600px] px-4 lg:mt-32 lg:px-8">
    <ScrollVar className={cn('flex flex-col-reverse gap-8 lg:items-center', flip ? 'lg:flex-row-reverse' : 'lg:flex-row')}>
      <div className="relative isolate min-w-0 lg:w-7/12">
        <div
          style={{ '--bleed': BLEED } as CSSProperties}
          className={cn(
            'relative aspect-4/5 overflow-hidden rounded-3xl lg:w-[calc(100%+var(--bleed))]',
            flip ? 'lg:rounded-r-none' : 'lg:ml-[calc(var(--bleed)*-1)] lg:rounded-l-none',
          )}
        >
          <Photo name={photo} alt={alt} sizes="(max-width: 1023px) 100vw, 58vw" />
        </div>
        {art && (
          <div
            aria-hidden="true"
            className={cn(
              'absolute bottom-4 left-1/2 z-10 -translate-x-1/2 text-xs lg:bottom-12 lg:translate-none lg:text-xl',
              flip ? 'lg:left-12' : 'lg:right-12 lg:left-auto',
            )}
          >
            <Art name={art} />
          </div>
        )}
      </div>

      <div style={{ '--parallax': BLEED_PARALLAX } as CSSProperties} className="min-w-0 lg:w-5/12 lg:transform-(--parallax) motion-reduce:transform-none">
        <Reveal className="flex flex-col items-start gap-8">
          <div className="flex flex-col gap-4">
            <SectionTitle size="hero" as="h2" highlight={highlight}>
              {title}
            </SectionTitle>
            <p className="max-w-xl text-xl font-medium text-balance text-secondary lg:text-2xl [&_strong]:font-medium [&_strong]:text-main">{text}</p>
          </div>
          {points && (
            <ul className="flex max-w-xl flex-col gap-4">
              {points.map((point) => (
                <li key={point} className="flex gap-4 text-sm font-medium lg:text-base">
                  <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <HiCheck className="size-4" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          )}
          {cta && <LinkButton href={cta[1]} variant="dark">{cta[0]}</LinkButton>}
        </Reveal>
      </div>
    </ScrollVar>
  </section>
);
