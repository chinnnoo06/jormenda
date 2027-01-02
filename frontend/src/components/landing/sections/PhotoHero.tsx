import { Art } from '@/components/landing/illustrations/Art';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import { Photo } from '@/components/landing/ui/Photo';
import { RevealOnLoad } from '@/components/landing/ui/Reveal';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import type { TArtName } from '@/types/landing/art';
import type { TCta } from '@/types/landing/sections';
import { fadeUp } from '@/utils/motion/reveal';

type TPhotoHeroProps = {
  id?: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  text: string;
  photo: string;
  alt: string;
  cta: TCta;
  more?: TCta;
  link?: TCta;
  art?: TArtName;
};

export const PhotoHero = ({ id = 'portada', eyebrow, title, highlight, text, photo, alt, cta, more, link, art }: TPhotoHeroProps) => (
  <section id={id} className="mx-auto mt-4 w-full max-w-[1600px] px-4 lg:mt-8 lg:px-8">
    <ScrollVar offset={['start start', 'end start']} className="relative isolate flex min-h-140 items-end overflow-hidden rounded-3xl bg-main lg:min-h-[80svh]">
      <div className="absolute inset-x-0 top-[-8%] -z-10 h-[116%] transform-[translateY(calc(var(--p,0)*7%))] motion-reduce:transform-none">
        <Photo name={photo} alt={alt} eager />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-main/85 via-main/30 to-main/15 lg:bg-linear-to-r lg:from-main/80 lg:via-main/35 lg:to-transparent" />

      <RevealOnLoad variants={fadeUp} className="flex max-w-4xl flex-col items-start gap-8 p-6 lg:p-12">
        <div className="flex flex-col items-start gap-4">
          <p className="text-sm font-medium text-on-brand lg:text-base">{eyebrow}</p>
          <SectionTitle size="hero" tone="light">{highlight ? `${title} ${highlight}` : title}</SectionTitle>
          <p className="max-w-2xl text-base text-balance text-on-brand/80 lg:text-lg">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-4 small:w-auto small:flex-row small:items-center">
          <LinkButton href={cta[1]} width="responsive">{cta[0]}</LinkButton>
          {more && <LinkButton href={more[1]} variant="light" width="responsive">{more[0]}</LinkButton>}
          {link && <UnderlineLink href={link[1]} className="w-fit text-base text-on-brand lg:text-lg">{link[0]}</UnderlineLink>}
        </div>
      </RevealOnLoad>

      {art && (
        <div aria-hidden="true" className="absolute right-12 bottom-12 text-sm max-xl:hidden">
          <Art name={art} />
        </div>
      )}
    </ScrollVar>
  </section>
);
