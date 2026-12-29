import { GAP, H2, LEAD } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';

/** Lista de renglones grandes: nombre a la izquierda y explicación a la derecha. */
export function Rows({ id, title, text, items, note, className }: { id?: string; title: string; text?: string; items: [string, string][]; note?: string; className?: string }) {
  return (
    <section id={id} className={cn('landing-shell scroll-mt-90', GAP, className)}>
      <h2 className={cn(H2, 'max-w-1100')}>{title}</h2>
      {text && <p className={cn(LEAD, 'mt-16 max-w-860 md:mt-24')}>{text}</p>}
      <dl className="mt-36 border-t border-landing-line md:mt-60">
        {items.map(([name, detail]) => (
          <div key={name} className="grid gap-8 border-b border-landing-line py-24 md:grid-cols-2 md:items-baseline md:gap-60 md:py-36">
            <dt className="text-[calc(2.4*var(--landing-rem))]/[1.15] font-semibold tracking-[-0.02em] text-balance md:text-[calc(3.6*var(--landing-rem))]/[1.12] md:max-lg:text-[calc(4*var(--landing-rem))]/[1.12]">{name}</dt>
            <dd className="text-[calc(1.7*var(--landing-rem))]/[1.45] text-landing-mute-strong md:text-[calc(2*var(--landing-rem))]/[1.45] md:max-lg:text-[calc(2.7*var(--landing-rem))]/[1.45]">{detail}</dd>
          </div>
        ))}
      </dl>
      {note && <p className="mt-18 max-w-1100 text-[calc(1.3*var(--landing-rem))]/[1.5] text-landing-mute-strong md:text-[calc(1.5*var(--landing-rem))] md:max-lg:max-w-none md:max-lg:text-[calc(2.1*var(--landing-rem))]">{note}</p>}
    </section>
  );
}
