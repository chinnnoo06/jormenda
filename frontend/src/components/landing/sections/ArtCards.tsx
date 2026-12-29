import { Art } from '@/components/landing/art/Art';
import { GAP, H2 } from '@/components/landing/ui/styles';
import type { TArtCard } from '@/types/landing/sections';
import { cn } from '@/utils/cn';

/** Tarjetas blancas con una pieza animada arriba. */
export function ArtCards({ id, title, items }: { id?: string; title?: string; items: TArtCard[] }) {
  return (
    <section id={id} className={cn('landing-shell', GAP)}>
      {title && <h2 className={cn(H2, 'mb-40 max-w-860 md:mb-70')}>{title}</h2>}
      <div className={cn('grid gap-16 md:gap-40', items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3')}>
        {items.map((it) => (
          <article key={it.title} className="group overflow-hidden rounded-landing-card-sm bg-white md:rounded-landing-card">
            <div aria-hidden="true" className="flex h-300 items-center justify-center overflow-hidden text-[calc(1.2*var(--landing-rem))] transition-colors duration-500 group-landing-hover:bg-landing-tint md:h-400 md:text-[calc(1.35*var(--landing-rem))]"><Art name={it.art} /></div>
            <div className="px-24 pt-10 pb-30 md:px-40 md:pb-44">
              <h3 className="text-[calc(2.2*var(--landing-rem))]/[1.2] font-semibold md:text-[calc(2.6*var(--landing-rem))]/[1.2]">{it.title}</h3>
              <p className="mt-10 text-[calc(1.6*var(--landing-rem))]/[1.45] text-landing-mute-strong md:text-[calc(1.8*var(--landing-rem))]/[1.45]">{it.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
