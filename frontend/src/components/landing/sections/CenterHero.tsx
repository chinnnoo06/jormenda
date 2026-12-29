import type { ReactNode } from 'react';
import { Button } from '@/components/landing/ui/Button';
import { Signed } from '@/components/landing/ui/Signed';
import { UnderlineLink } from '@/components/landing/ui/UnderlineLink';
import type { TCta } from '@/types/landing/sections';

/** Portada centrada con piezas del producto debajo. */
export function CenterHero({ eyebrow, title, mark, text, cta, more, children }: { eyebrow: string; title: string; mark?: string; text: string; cta?: TCta; more?: TCta; children?: ReactNode }) {
  return (
    <section className="landing-shell mt-120 md:mt-200">
      <div className="mx-auto flex max-w-1080 flex-col items-start md:items-center md:text-center">
        <p className="mb-14 text-[calc(1.4*var(--landing-rem))]/[1.21] font-medium text-landing-brand md:mb-22 md:text-[calc(1.8*var(--landing-rem))]/[1.2] md:max-lg:text-[calc(2.4*var(--landing-rem))]/[1.2]">{eyebrow}</p>
        <h1 className="text-[length:min(calc(4.6*var(--landing-rem)),12vw)]/[1.05] font-semibold tracking-[-0.02em] text-balance md:text-[calc(8*var(--landing-rem))]/[0.97]">
          {title}
          {mark && <> <Signed>{mark}</Signed></>}
        </h1>
        <p className="mt-18 max-w-780 text-[calc(1.7*var(--landing-rem))]/[1.4] md:mt-28 md:max-w-900 md:text-[calc(2.1*var(--landing-rem))]/[1.4] md:max-lg:text-[calc(2.8*var(--landing-rem))]/[1.4]">{text}</p>
        {cta && (
          <div className="mt-26 flex flex-wrap items-center gap-20 md:mt-34 md:justify-center">
            <Button href={cta[1]} variant="primary" size="medium">{cta[0]}</Button>
            {more && <UnderlineLink href={more[1]} className="text-[calc(1.8*var(--landing-rem))]/[1.2]">{more[0]}</UnderlineLink>}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}
