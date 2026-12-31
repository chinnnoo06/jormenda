import { Link } from 'react-router';
import { ArrowIcon } from '@/components/landing/ui/ArrowIcon';
import { H2, LANDING_SHELL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { RESOURCES } from '@/utils/data/landing/resources';

const TONES = { brand: 'bg-brand text-on-brand', ink: 'bg-main text-on-brand', pink: 'bg-brand/15 text-brand' };

/** Tarjetas de recursos. Con `skip` muestra otros tres, para cerrar la página de uno. */
export function ResourceCards({ skip, title, className }: { skip?: string; title?: string; className?: string }) {
  const at = RESOURCES.findIndex((r) => r.href === skip);
  const items = skip ? [1, 2, 3].map((n) => RESOURCES[(at + n) % RESOURCES.length]) : RESOURCES;
  return (
    <section className={cn(LANDING_SHELL, className ?? 'mt-24 md:mt-50')}>
      {title && <h2 className={cn(H2, 'mb-9 md:mb-15')}>{title}</h2>}
      <ul className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6')}>
        {items.map((r) => (
          <li key={r.href} className={cn(skip && 'sm:max-lg:last:hidden')}>
            <Link to={r.href} className="group flex h-full flex-col overflow-hidden rounded-landing-card-sm bg-card md:rounded-landing-card">
              <span aria-hidden="true" className={cn('flex h-47.5 items-end overflow-hidden p-6 md:h-62.5 md:p-8.5', TONES[r.tone])}>
                <span className="text-[52px]/[0.9] font-semibold tracking-[-0.04em] whitespace-nowrap transition-transform duration-500 group-hover:-translate-y-1.5 md:text-[74px]/[0.9]">{r.mark}</span>
              </span>
              <span className="flex flex-1 flex-col p-6 md:p-8.5">
                <span className="text-[14px]/[1.2] font-medium text-brand md:text-[16px]/[1.2]">{r.kind}</span>
                <span className="mt-2 text-[22px]/[1.18] font-semibold md:text-[26px]/[1.15]">{r.title}</span>
                <span className="mt-2 mb-6 text-[16px]/[1.4] text-secondary md:text-[18px]/[1.4]">{r.text}</span>
                <span className="mt-auto flex items-center gap-2 text-[16px]/[1.2] font-semibold transition-[gap] group-hover:gap-3.5 group-hover:text-brand md:text-[17px]/[1.2]">Abrir <ArrowIcon name="flecha-larga" className="h-2.25 w-3.25" /></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
