import { Link } from 'react-router';
import { Art } from '@/components/landing/illustrations/Art';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import type { TArtName } from '@/types/landing/art';
import type { TCta } from '@/types/landing/sections';
import { cn } from '@/utils/cn';
import { LANDING_SHELL } from '@/components/landing/ui/styles';

/** Portada con foto a sangre redondeada. */
export function PhotoHero({ eyebrow, title, text, photo, alt, focus, cta, more, link, art }: { eyebrow: string; title: string; text: string; photo: string; alt: string; focus?: string; cta: TCta; more?: TCta; link?: TCta; art?: TArtName }) {
  return (
    <section className={cn(LANDING_SHELL, 'mt-24 md:mt-37')}>
      <ScrollVar offset={['start start', 'end start']} className="relative flex min-h-[calc(100svh-130px)] items-end overflow-hidden rounded-landing-card-sm bg-main text-on-brand md:min-h-[min(82vh,860px)] md:rounded-landing-card">
        <div className="absolute inset-x-0 -top-[8%] h-[116%] [transform:translateY(calc(var(--p,0)*7%))] motion-reduce:transform-none"><Photo name={photo} alt={alt} eager className={focus} /></div>
        <div className="absolute inset-0 bg-linear-to-t from-main/85 via-main/30 to-main/15 md:bg-linear-to-r md:from-main/80 md:via-main/35 md:to-transparent" />
        <div className="relative max-w-215 p-6 pb-9 md:p-20">
          <p className="mb-4 text-[14px]/[1.3] font-semibold md:text-[17px]/[1.3]">{eyebrow}</p>
          <h1 className="text-[length:min(46px,12vw)]/none font-semibold tracking-[-0.02em] text-balance md:text-[80px]/[0.97]">{title}</h1>
          <p className="mt-5 max-w-150 text-[17px]/[1.4] md:mt-7.5 md:text-[21px]/[1.4]">{text}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3 md:mt-10">
            <LinkButton href={cta[1]}>{cta[0]}</LinkButton>
            {more && <LinkButton href={more[1]} variant="light">{more[0]}</LinkButton>}
            {link && <Link to={link[1]} className="flex h-12.5 items-center px-3 text-[17px]/none font-semibold underline decoration-2 underline-offset-6 transition-opacity hover:opacity-80 md:text-[19px]/none">{link[0]}</Link>}
          </div>
        </div>
        {art && <div aria-hidden="true" className="absolute right-20 bottom-20 text-[15px] max-lg:hidden"><Art name={art} /></div>}
      </ScrollVar>
    </section>
  );
}
