import { Art } from '@/components/landing/illustrations/Art';
import { GAP, H2, LANDING_SHELL } from '@/components/landing/ui/styles';
import type { TArtCard } from '@/types/landing/sections';
import { cn } from '@/utils/cn';

/** Tarjetas blancas con una pieza animada arriba. */
export function ArtCards({ id, title, items }: { id?: string; title?: string; items: TArtCard[] }) {
  return (
    <section id={id} className={cn(LANDING_SHELL, GAP)}>
      {title && <h2 className={cn(H2, 'mb-10 max-w-215 md:mb-17.5')}>{title}</h2>}
      <div className={cn('grid gap-4 md:gap-10', items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3')}>
        {items.map((it) => (
          <article key={it.title} className="group overflow-hidden rounded-landing-card-sm bg-card md:rounded-landing-card">
            <div aria-hidden="true" className="flex h-75 items-center justify-center overflow-hidden text-[12px] transition-colors duration-500 group-hover:bg-brand/10 md:h-100 md:text-[13.5px]"><Art name={it.art} /></div>
            <div className="px-6 pt-2.5 pb-7.5 md:px-10 md:pb-11">
              <h3 className="text-[22px]/[1.2] font-semibold md:text-[26px]/[1.2]">{it.title}</h3>
              <p className="mt-2.5 text-[16px]/[1.45] text-secondary md:text-[18px]/[1.45]">{it.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
