import { MobileIcon } from '@/components/landing/layout/MobileIcon';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import type { TNavEntry } from '@/types/landing/navigation';

export function MobileCardLinks({ items }: { items: TNavEntry[] }) {
  return items.map((it) => (
    <SiteLink
      key={it.title}
      href={it.href}
      className="flex items-start gap-12 border-b border-landing-hairline py-15 last:border-b-0"
    >
      <MobileIcon name={it.icon} />
      <span className="flex min-w-0 flex-col gap-3">
        <span className="flex items-center gap-8 text-[calc(1.5*var(--landing-rem))]/[1.3] font-semibold">
          {it.title}
        </span>
        <span className="text-[calc(1.3*var(--landing-rem))]/[1.35] text-landing-tab">{it.desc}</span>
      </span>
    </SiteLink>
  ));
}
