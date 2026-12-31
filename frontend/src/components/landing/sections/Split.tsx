import { LuCheck } from 'react-icons/lu';
import { Art } from '@/components/landing/illustrations/Art';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { GAP, H2, LANDING_SHELL, LEAD } from '@/components/landing/ui/styles';
import type { TArtName } from '@/types/landing/art';
import type { TCta } from '@/types/landing/sections';
import { cn } from '@/utils/cn';

/** Foto con una pieza del producto encima y texto al lado. */
export function Split({ id, photo, alt = '', focus, art, title, text, points, cta, flip, className }: { id?: string; photo: string; alt?: string; focus?: string; art?: TArtName; title: string; text: string; points?: string[]; cta?: TCta; flip?: boolean; className?: string }) {
  return (
    <section id={id} className={cn(LANDING_SHELL, GAP, className)}>
      <ScrollVar offset={['start end', 'end start']} className="grid items-center gap-10 md:grid-cols-2 md:gap-30">
        <div className={cn('relative', flip && 'md:order-2')}>
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-landing-card-sm md:rounded-landing-card"><Photo name={photo} alt={alt} sizes="(max-width: 767px) 100vw, 46vw" className={focus} /></div>
          {art && (
            <div aria-hidden="true" className={cn('absolute bottom-6 text-[11px] md:bottom-22.5 md:text-[14.5px] md:[transform:translateY(calc(60px-120px*var(--p,0)))]', flip ? 'right-4 md:right-auto md:-left-17.5' : 'right-4 md:-right-17.5')}><Art name={art} /></div>
          )}
        </div>
        <div className="max-w-150">
          <h2 className={H2}>{title}</h2>
          <p className={cn(LEAD, 'mt-4.5 md:mt-6.5')}>{text}</p>
          {points && (
            <ul className="mt-6.5 flex flex-col gap-3.5 text-[17px]/[1.4] font-medium md:mt-9 md:text-[20px]/[1.4]">
              {points.map((p) => (
                <li key={p} className="flex gap-3.5"><span aria-hidden="true" className="mt-0.25 flex size-6.5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"><LuCheck aria-hidden="true" className="size-3.5" strokeWidth={3} /></span>{p}</li>
              ))}
            </ul>
          )}
          {cta && <LinkButton href={cta[1]} variant="dark" className="mt-7.5 md:mt-10">{cta[0]}</LinkButton>}
        </div>
      </ScrollVar>
    </section>
  );
}
