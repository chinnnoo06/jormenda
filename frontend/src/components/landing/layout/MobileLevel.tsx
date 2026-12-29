import { useState } from 'react';
import { MobileCardLinks } from '@/components/landing/layout/MobileCardLinks';
import { MobileDrill } from '@/components/landing/layout/MobileDrill';
import { MobileIcon } from '@/components/landing/layout/MobileIcon';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import type { TMegaKey } from '@/types/landing/navigation';
import { MEGA } from '@/utils/data/landing/navigation';

export function MobileLevel({ id }: { id: TMegaKey }) {
  const panel = MEGA[id];
  const [family, setFamily] = useState<number | null>(null);
  if (panel.kind !== 'master') return <MobileCardLinks items={panel.items} />;
  return (
    <ul>
      {panel.families.map((f, i) => (
        <li key={f.label} className="border-b border-landing-ink/8 last:border-b-0">
          <MobileDrill
            id={`${id}--${i}`}
            icon={f.featured.icon}
            open={family === i}
            onToggle={() => setFamily(family === i ? null : i)}
          >
            {f.label}
          </MobileDrill>
          {family === i && (
            <ul className="flex animate-landing-level flex-col gap-2 pl-12">
              {f.items.map((it) => (
                <li key={it.title}>
                  <SiteLink href={it.href} className="flex min-h-50 items-center gap-10 py-11 text-[calc(1.6*var(--landing-rem))]/[1.4]">
                    <MobileIcon name={it.icon} />
                    {it.title}
                  </SiteLink>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
