import type { ReactNode } from 'react';
import { Art } from '@/components/landing/art/Art';
import { Button } from '@/components/landing/ui/Button';
import { GAP, H2 } from '@/components/landing/ui/styles';
import type { TArtName } from '@/types/landing/art';
import type { TCta } from '@/types/landing/sections';
import { cn } from '@/utils/cn';

/** Bloque oscuro con una pieza al lado. */
export function DarkBanner({ id, title, text, cta, art, children, note }: { id?: string; title: ReactNode; text: string; cta?: TCta; art?: TArtName; children?: ReactNode; note?: string }) {
  return (
    <section id={id} className={cn('landing-shell', GAP)}>
      <div className="relative grid grid-cols-1 items-center gap-40 overflow-hidden rounded-landing-card-sm bg-landing-ink p-26 py-50 text-white md:min-h-520 md:grid-cols-2 md:gap-80 md:rounded-landing-card md:p-100">
        <div>
          <h2 className={H2}>{title}</h2>
          <p className="mt-20 max-w-600 text-[calc(1.7*var(--landing-rem))]/[1.45] text-white/80 md:mt-28 md:text-[calc(2.1*var(--landing-rem))]/[1.45]">{text}</p>
          {cta && <Button href={cta[1]} variant="primary" className="mt-30 md:mt-40">{cta[0]}</Button>}
        </div>
        {art && <div aria-hidden="true" className="flex justify-center text-[min(calc(1.3*var(--landing-rem)),3.4vw)] md:text-[calc(1.7*var(--landing-rem))]"><Art name={art} /></div>}
        {children}
      </div>
      {note && <p className="mt-18 text-[calc(1.3*var(--landing-rem))]/[1.5] text-landing-mute-strong md:text-[calc(1.5*var(--landing-rem))]">{note}</p>}
    </section>
  );
}
