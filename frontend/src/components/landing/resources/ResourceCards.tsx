import { ArrowIcon } from '@/components/landing/ui/ArrowIcon';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { H2, TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { RESOURCES } from '@/utils/data/landing/resources';

const TONES = { brand: 'bg-landing-brand text-white', ink: 'bg-landing-ink text-white', pink: 'bg-landing-badge text-landing-brand' };

/** Tarjetas de recursos. Con `skip` muestra otros tres, para cerrar la página de uno. */
export function ResourceCards({ skip, title, className }: { skip?: string; title?: string; className?: string }) {
  const at = RESOURCES.findIndex((r) => r.href === skip);
  const items = skip ? [1, 2, 3].map((n) => RESOURCES[(at + n) % RESOURCES.length]) : RESOURCES;
  return (
    <section className={cn('landing-shell', className ?? 'mt-96 md:mt-200')}>
      {title && <h2 className={cn(H2, 'mb-36 md:mb-60')}>{title}</h2>}
      <ul className={cn('grid gap-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-24', TABLET)}>
        {items.map((r) => (
          <li key={r.href} className={cn(skip && 'sm:max-lg:last:hidden')}>
            <SiteLink href={r.href} className="group flex h-full flex-col overflow-hidden rounded-landing-card-sm bg-white md:rounded-landing-card">
              <span aria-hidden="true" className={cn('flex h-190 items-end overflow-hidden p-24 md:h-250 md:p-34', TONES[r.tone])}>
                <span className="text-[calc(5.2*var(--landing-rem))]/[0.9] font-semibold tracking-[-0.04em] whitespace-nowrap transition-transform duration-500 group-landing-hover:-translate-y-6 md:text-[calc(7.4*var(--landing-rem))]/[0.9]">{r.mark}</span>
              </span>
              <span className="flex flex-1 flex-col p-24 md:p-34">
                <span className="text-[calc(1.4*var(--landing-rem))]/[1.2] font-medium text-landing-brand md:text-[calc(1.6*var(--landing-rem))]/[1.2]">{r.kind}</span>
                <span className="mt-8 text-[calc(2.2*var(--landing-rem))]/[1.18] font-semibold md:text-[calc(2.6*var(--landing-rem))]/[1.15]">{r.title}</span>
                <span className="mt-8 mb-24 text-[calc(1.6*var(--landing-rem))]/[1.4] text-landing-mute-strong md:text-[calc(1.8*var(--landing-rem))]/[1.4]">{r.text}</span>
                <span className="mt-auto flex items-center gap-8 text-[calc(1.6*var(--landing-rem))]/[1.2] font-semibold transition-[gap] group-landing-hover:gap-14 group-landing-hover:text-landing-brand md:text-[calc(1.7*var(--landing-rem))]/[1.2]">Abrir <ArrowIcon name="flecha-larga" className="h-9 w-13" /></span>
              </span>
            </SiteLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
