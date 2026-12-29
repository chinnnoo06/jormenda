import { Art } from '@/components/landing/art/Art';
import { MegaCue } from '@/components/landing/layout/MegaCue';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import type { TNavEntry } from '@/types/landing/navigation';

export function MegaCards({ items }: { items: TNavEntry[] }) {
  return (
    <div className="grid grid-cols-3 gap-24">
      {items.map((it) => (
        <SiteLink
          key={it.title}
              href={it.href}
          className="group relative flex min-h-310 flex-col justify-end overflow-hidden rounded-[calc(1.6*var(--landing-rem))] bg-landing-lilac transition-transform duration-200 landing-hover:-translate-y-3"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 flex h-165 items-start justify-center overflow-hidden pt-24 text-[calc(1.05*var(--landing-rem))] mask-b-from-75%"><Art name={it.art!} /></span>
          <span className="relative flex flex-col items-start gap-4 px-18 pb-18">
            <span className="flex items-center gap-10 text-[calc(2*var(--landing-rem))]/[1.25] font-semibold">
              {it.title}
            </span>
            <span className="mb-6 text-[calc(1.6*var(--landing-rem))]/[1.35] text-landing-nav-text">
              {it.desc}
            </span>
            <MegaCue />
          </span>
        </SiteLink>
      ))}
    </div>
  );
}
