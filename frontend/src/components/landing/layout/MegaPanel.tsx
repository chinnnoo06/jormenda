import { MegaCards } from '@/components/landing/layout/MegaCards';
import { MegaClosing } from '@/components/landing/layout/MegaClosing';
import { MegaFeatured } from '@/components/landing/layout/MegaFeatured';
import { MegaMasterDetail } from '@/components/landing/layout/MegaMasterDetail';
import { MEGA_DESC, MEGA_ICON_BOX, MEGA_TITLE } from '@/components/landing/layout/megaStyles';
import { NavIcon } from '@/components/landing/ui/NavIcon';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import type { TMegaKey } from '@/types/landing/navigation';
import { cn } from '@/utils/cn';
import { MEGA } from '@/utils/data/landing/navigation';

export function MegaPanel({ id }: { id: TMegaKey }) {
  const panel = MEGA[id];
  if (panel.kind === 'cards')
    return <MegaCards items={panel.items} />;
  if (panel.kind === 'master')
    return <MegaMasterDetail id={id} families={panel.families} closing={panel.closing} />;
  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-40">
        <div className="grid grid-cols-3 gap-x-32 gap-y-24">
          {panel.items.map((it) => (
            <SiteLink
              key={it.title}
              href={it.href}
              className="group flex items-start gap-12 rounded-[calc(1*var(--landing-rem))] px-12 py-10 transition-colors landing-hover:bg-landing-tint"
            >
              <span aria-hidden="true" className={cn(MEGA_ICON_BOX, 'rounded-[calc(1*var(--landing-rem))]')}>
                <NavIcon name={it.icon} />
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn(MEGA_TITLE, 'mb-3 block leading-[1.2] group-landing-hover:text-landing-brand')}>{it.title}</span>
                <span className={MEGA_DESC}>{it.desc}</span>
              </span>
            </SiteLink>
          ))}
        </div>
        <MegaFeatured entry={panel.featured} />
      </div>
      <MegaClosing to={panel.closing} />
    </>
  );
}
