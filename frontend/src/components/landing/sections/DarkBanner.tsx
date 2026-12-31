import type { ReactNode } from 'react';
import { Art } from '@/components/landing/illustrations/Art';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { GAP, H2, LANDING_SHELL } from '@/components/landing/ui/styles';
import type { TArtName } from '@/types/landing/art';
import type { TCta } from '@/types/landing/sections';
import { cn } from '@/utils/cn';

/** Bloque oscuro con una pieza al lado. */
export function DarkBanner({ id, title, text, cta, art, children, note }: { id?: string; title: ReactNode; text: string; cta?: TCta; art?: TArtName; children?: ReactNode; note?: string }) {
  return (
    <section id={id} className={cn(LANDING_SHELL, GAP)}>
      <div className="relative grid grid-cols-1 items-center gap-10 overflow-hidden rounded-landing-card-sm bg-main p-6.5 py-12.5 text-on-brand md:min-h-130 md:grid-cols-2 md:gap-20 md:rounded-landing-card md:p-25">
        <div>
          <h2 className={H2}>{title}</h2>
          <p className="mt-5 max-w-150 text-[17px]/[1.45] text-on-brand/80 md:mt-7 md:text-[21px]/[1.45]">{text}</p>
          {cta && <LinkButton href={cta[1]} className="mt-7.5 md:mt-10">{cta[0]}</LinkButton>}
        </div>
        {art && <div aria-hidden="true" className="flex justify-center text-[min(13px,3.4vw)] md:text-[17px]"><Art name={art} /></div>}
        {children}
      </div>
      {note && <p className="mt-4.5 text-[13px]/[1.5] text-secondary md:text-[15px]">{note}</p>}
    </section>
  );
}
