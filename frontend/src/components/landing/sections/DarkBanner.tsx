import type { ReactNode } from 'react';
import { Art } from '@/components/landing/illustrations/Art';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import type { TArtName } from '@/types/landing/art';
import type { TCta } from '@/types/landing/sections';
import { fadeUpScale } from '@/utils/motion/reveal';

type TDarkBannerProps = {
  id?: string;
  title: string;
  text: string;
  cta?: TCta;
  art?: TArtName;
  children?: ReactNode;
  note?: string;
};

// Caja oscura: el texto a la izquierda y a la derecha una ilustración (`art`) o una pieza propia (`children`).
export const DarkBanner = ({ id = 'destacado', title, text, cta, art, children, note }: TDarkBannerProps) => (
  <section id={id} className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
    <Reveal variants={fadeUpScale} className="flex flex-col gap-8 overflow-hidden rounded-3xl bg-main p-6 text-on-brand lg:flex-row lg:items-center lg:gap-24 lg:p-12">
      <div className="flex min-w-0 flex-col items-start gap-8 lg:w-1/2">
        <div className="flex flex-col gap-4">
          <SectionTitle tone="light">{title}</SectionTitle>
          <p className="max-w-2xl text-base text-on-brand/80 lg:text-lg">{text}</p>
        </div>
        {cta && <LinkButton href={cta[1]}>{cta[0]}</LinkButton>}
      </div>
      {(art || children) && (
        <div className="flex min-w-0 justify-center lg:w-1/2">
          {art ? (
            <div aria-hidden="true" className="text-xs sm:text-sm lg:text-base">
              <Art name={art} />
            </div>
          ) : (
            children
          )}
        </div>
      )}
    </Reveal>
    {note && <p className="text-sm text-secondary lg:text-base">{note}</p>}
  </section>
);
