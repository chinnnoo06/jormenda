import { Art } from '@/components/landing/art/Art';
import { Button } from '@/components/landing/ui/Button';
import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import type { TArtName } from '@/types/landing/art';
import type { TCta } from '@/types/landing/sections';

/** Portada con foto a sangre redondeada. */
export function PhotoHero({ eyebrow, title, text, photo, alt, focus, cta, more, link, art }: { eyebrow: string; title: string; text: string; photo: string; alt: string; focus?: string; cta: TCta; more?: TCta; link?: TCta; art?: TArtName }) {
  return (
    <section className="landing-shell mt-96 md:mt-148">
      <ScrollVar offset={['start start', 'end start']} className="relative flex min-h-[calc(100svh-calc(13*var(--landing-rem)))] items-end overflow-hidden rounded-landing-card-sm bg-landing-ink text-white md:min-h-[min(82vh,calc(86*var(--landing-rem)))] md:rounded-landing-card">
        <div className="absolute inset-x-0 -top-[8%] h-[116%] [transform:translateY(calc(var(--p,0)*7%))] motion-reduce:transform-none"><Photo name={photo} alt={alt} eager className={focus} /></div>
        <div className="absolute inset-0 bg-linear-to-t from-landing-ink/85 via-landing-ink/30 to-landing-ink/15 md:bg-linear-to-r md:from-landing-ink/80 md:via-landing-ink/35 md:to-transparent" />
        <div className="relative max-w-860 p-24 pb-36 md:p-80">
          <p className="mb-16 text-[calc(1.4*var(--landing-rem))]/[1.3] font-semibold md:text-[calc(1.7*var(--landing-rem))]/[1.3]">{eyebrow}</p>
          <h1 className="text-[length:min(calc(4.6*var(--landing-rem)),12vw)]/none font-semibold tracking-[-0.02em] text-balance md:text-[calc(8*var(--landing-rem))]/[0.97]">{title}</h1>
          <p className="mt-20 max-w-600 text-[calc(1.7*var(--landing-rem))]/[1.4] md:mt-30 md:text-[calc(2.1*var(--landing-rem))]/[1.4]">{text}</p>
          <div className="mt-28 flex flex-wrap items-center gap-12 md:mt-40">
            <Button href={cta[1]} variant="primary" size="medium">{cta[0]}</Button>
            {more && <Button href={more[1]} variant="light" size="medium">{more[0]}</Button>}
            {link && <SiteLink href={link[1]} className="flex h-50 items-center px-12 text-[calc(1.7*var(--landing-rem))]/none font-semibold underline decoration-2 underline-offset-6 transition-opacity landing-hover:opacity-80 md:text-[calc(1.9*var(--landing-rem))]/none">{link[0]}</SiteLink>}
          </div>
        </div>
        {art && <div aria-hidden="true" className="absolute right-80 bottom-80 text-[calc(1.5*var(--landing-rem))] max-lg:hidden"><Art name={art} /></div>}
      </ScrollVar>
    </section>
  );
}
