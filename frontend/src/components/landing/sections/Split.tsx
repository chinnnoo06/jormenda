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

type TSplitProps = {
  id?: string;
  photo: string;
  alt?: string;
  art?: TArtName;
  title: string;
  text: string;
  points?: string[];
  cta?: TCta;
  flip?: boolean;
};

// Foto con una pieza del producto encima y el texto al lado (`flip` pone la foto a la derecha). La pieza sube un poco con el scroll.
export const Split = ({ id = 'detalle', photo, alt = '', art, title, text, points, cta, flip }: TSplitProps) => (
  <section id={id} className="mx-auto mt-24 w-full max-w-[1600px] px-4 lg:mt-32 lg:px-8">
    <Reveal>
      <ScrollVar offset={['start end', 'end start']} className={cn('flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-24', flip && 'lg:flex-row-reverse')}>
        <div className="relative isolate min-w-0 lg:w-1/2">
          <div className="relative aspect-4/5 overflow-hidden rounded-3xl">
            <Photo name={photo} alt={alt} sizes="(max-width: 1023px) 100vw, 50vw" />
          </div>
          {art && (
            <div
              aria-hidden="true"
              className={cn(
                'absolute bottom-6 z-10 text-xs lg:bottom-24 lg:text-sm lg:transform-[translateY(calc(60px-120px*var(--p,0)))] motion-reduce:transform-none',
                flip ? 'right-4 lg:right-auto lg:-left-16' : 'right-4 lg:-right-16',
              )}
            >
              <Art name={art} />
            </div>
          )}
        </div>
        <div className="flex min-w-0 flex-col items-start gap-8 lg:w-1/2">
          <div className="flex max-w-2xl flex-col gap-4">
            <SectionTitle>{title}</SectionTitle>
            <p className="text-base text-secondary lg:text-lg">{text}</p>
          </div>
          {points && (
            <ul className="flex max-w-2xl flex-col gap-4">
              {points.map((point) => (
                <li key={point} className="flex gap-4 text-sm font-medium lg:text-base">
                  <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <HiCheck className="size-4 lg:size-4.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          )}
          {cta && <LinkButton href={cta[1]} variant="dark">{cta[0]}</LinkButton>}
        </div>
      </ScrollVar>
    </Reveal>
  </section>
);
