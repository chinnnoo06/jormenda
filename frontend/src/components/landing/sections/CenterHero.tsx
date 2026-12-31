import type { ReactNode } from 'react';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Signed } from '@/components/landing/ui/Signed';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import type { TCta } from '@/types/landing/sections';
import { cn } from '@/utils/cn';
import { LANDING_SHELL } from '@/components/landing/ui/styles';

/** Portada centrada con piezas del producto debajo. */
export function CenterHero({ eyebrow, title, mark, text, cta, more, children }: { eyebrow: string; title: string; mark?: string; text: string; cta?: TCta; more?: TCta; children?: ReactNode }) {
  return (
    <section className={cn(LANDING_SHELL, 'mt-30 md:mt-50')}>
      <div className="mx-auto flex max-w-270 flex-col items-start md:items-center md:text-center">
        <p className="mb-3.5 text-[14px]/[1.21] font-medium text-brand md:mb-5.5 md:text-[18px]/[1.2]">{eyebrow}</p>
        <h1 className="text-[length:min(46px,12vw)]/[1.05] font-semibold tracking-[-0.02em] text-balance md:text-[80px]/[0.97]">
          {title}
          {mark && <> <Signed>{mark}</Signed></>}
        </h1>
        <p className="mt-4.5 max-w-195 text-[17px]/[1.4] md:mt-7 md:max-w-225 md:text-[21px]/[1.4]">{text}</p>
        {cta && (
          <div className="mt-6.5 flex flex-wrap items-center gap-5 md:mt-8.5 md:justify-center">
            <LinkButton href={cta[1]}>{cta[0]}</LinkButton>
            {more && <UnderlineLink href={more[1]} className="text-[18px]/[1.2]">{more[0]}</UnderlineLink>}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}
