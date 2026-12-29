import { useState } from 'react';
import { MegaClosing } from '@/components/landing/layout/MegaClosing';
import { MegaFeatured } from '@/components/landing/layout/MegaFeatured';
import { MEGA_DESC, MEGA_ICON_BOX, MEGA_TITLE } from '@/components/landing/layout/megaStyles';
import { NavIcon } from '@/components/landing/ui/NavIcon';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import type { TMegaKey, TNavFamily } from '@/types/landing/navigation';
import { cn } from '@/utils/cn';

export function MegaMasterDetail({
  id,
  families,
  closing,
}: {
  id: TMegaKey;
  families: TNavFamily[];
  closing: [string, string];
}) {
  const [active, setActive] = useState(0);
  const family = families[active];
  return (
    <>
      <div className="grid grid-cols-[calc(26*var(--landing-rem))_minmax(0,1fr)_auto] items-start gap-24">
        <div role="tablist" aria-orientation="vertical" className="flex flex-col gap-4 border-r border-landing-hairline pr-24">
          {families.map((f, i) => (
            <button
              key={f.label}
              type="button"
              role="tab"
              id={`md-tab-${id}-${i}`}
              aria-selected={i === active}
              aria-controls={`md-${id}`}
              data-md-trigger={i}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={cn(
                MEGA_TITLE,
                'flex items-center gap-12 rounded-[calc(1*var(--landing-rem))] px-12 py-10 text-left leading-[1.2] transition-colors',
                i === active ? 'bg-landing-tint text-landing-brand' : 'text-landing-ink',
              )}
            >
              <span className="flex-1">{f.label}</span>
              <span
                className={cn(
                  'size-6 rotate-45 border-t-[1.5px] border-r-[1.5px] border-current',
                  i !== active && 'opacity-35',
                )}
              />
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id={`md-${id}`}
          aria-labelledby={`md-tab-${id}-${active}`}
          className={cn(
            'grid grid-cols-[repeat(2,minmax(0,calc(42*var(--landing-rem))))] content-start gap-4',
            'min-h-250',
          )}
        >
          {family.items.map((it) => (
            <SiteLink
              key={it.title}
              href={it.href}
              className="group flex w-[calc(100%calc(-1.6*var(--landing-rem)))] items-start gap-10 rounded-[calc(1*var(--landing-rem))] px-12 pt-[calc(1.84*var(--landing-rem))] pb-12 transition-colors landing-hover:bg-landing-tint"
            >
              <span aria-hidden="true" className={cn(MEGA_ICON_BOX, 'mt-[calc(-0.64*var(--landing-rem))]')}>
                <NavIcon name={it.icon} />
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn(MEGA_TITLE, 'flex items-center gap-8 leading-[1.25] group-landing-hover:text-landing-brand')}>
                  {it.title}
                </span>
                <span className={cn(MEGA_DESC, 'mt-3')}>{it.desc}</span>
              </span>
            </SiteLink>
          ))}
        </div>
        <MegaFeatured entry={family.featured} />
      </div>
      <MegaClosing to={closing} />
    </>
  );
}
