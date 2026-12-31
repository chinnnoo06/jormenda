import { GAP, H2, LANDING_SHELL, LEAD } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';

/** Lista de renglones grandes: nombre a la izquierda y explicación a la derecha. */
export function Rows({ id, title, text, items, note, className }: { id?: string; title: string; text?: string; items: [string, string][]; note?: string; className?: string }) {
  return (
    <section id={id} className={cn(LANDING_SHELL, 'scroll-mt-22.5', GAP, className)}>
      <h2 className={cn(H2, 'max-w-275')}>{title}</h2>
      {text && <p className={cn(LEAD, 'mt-4 max-w-215 md:mt-6')}>{text}</p>}
      <dl className="mt-9 border-t border-line md:mt-15">
        {items.map(([name, detail]) => (
          <div key={name} className="grid gap-2 border-b border-line py-6 md:grid-cols-2 md:items-baseline md:gap-15 md:py-9">
            <dt className="text-[24px]/[1.15] font-semibold tracking-[-0.02em] text-balance md:text-[36px]/[1.12]">{name}</dt>
            <dd className="text-[17px]/[1.45] text-secondary md:text-[20px]/[1.45]">{detail}</dd>
          </div>
        ))}
      </dl>
      {note && <p className="mt-4.5 max-w-275 text-[13px]/[1.5] text-secondary md:text-[15px]">{note}</p>}
    </section>
  );
}
