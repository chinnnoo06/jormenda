import { LuCheck } from 'react-icons/lu';
import { Art } from '@/components/landing/art/Art';
import { Button } from '@/components/landing/ui/Button';
import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { GAP, H2, LEAD } from '@/components/landing/ui/styles';
import type { TArtName } from '@/types/landing/art';
import type { TCta } from '@/types/landing/sections';
import { cn } from '@/utils/cn';

/** Foto con una pieza del producto encima y texto al lado. */
export function Split({ id, photo, alt = '', focus, art, title, text, points, cta, flip, className }: { id?: string; photo: string; alt?: string; focus?: string; art?: TArtName; title: string; text: string; points?: string[]; cta?: TCta; flip?: boolean; className?: string }) {
  return (
    <section id={id} className={cn('landing-shell', GAP, className)}>
      <ScrollVar offset={['start end', 'end start']} className="grid items-center gap-40 md:grid-cols-2 md:gap-120">
        <div className={cn('relative', flip && 'md:order-2')}>
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-landing-card-sm md:rounded-landing-card"><Photo name={photo} alt={alt} sizes="(max-width: 767px) 100vw, 46vw" className={focus} /></div>
          {art && (
            <div aria-hidden="true" className={cn('absolute bottom-24 text-[calc(1.1*var(--landing-rem))] md:bottom-90 md:text-[calc(1.45*var(--landing-rem))] md:[transform:translateY(calc(calc(6*var(--landing-rem))-calc(12*var(--landing-rem))*var(--p,0)))]', flip ? 'right-16 md:right-auto md:-left-70' : 'right-16 md:-right-70')}><Art name={art} /></div>
          )}
        </div>
        <div className="max-w-600">
          <h2 className={H2}>{title}</h2>
          <p className={cn(LEAD, 'mt-18 md:mt-26')}>{text}</p>
          {points && (
            <ul className="mt-26 flex flex-col gap-14 text-[calc(1.7*var(--landing-rem))]/[1.4] font-medium md:mt-36 md:text-[calc(2*var(--landing-rem))]/[1.4]">
              {points.map((p) => (
                <li key={p} className="flex gap-14"><span aria-hidden="true" className="mt-1 flex size-26 shrink-0 items-center justify-center rounded-full bg-landing-tint text-landing-brand"><LuCheck aria-hidden="true" className="size-14" strokeWidth={3} /></span>{p}</li>
              ))}
            </ul>
          )}
          {cta && <Button href={cta[1]} className="mt-30 md:mt-40">{cta[0]}</Button>}
        </div>
      </ScrollVar>
    </section>
  );
}
