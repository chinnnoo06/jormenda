import { MegaClosing } from '@/components/landing/ui/layout/header/mega/MegaClosing';
import { MegaFeatured } from '@/components/landing/ui/layout/header/mega/MegaFeatured';
import { MegaItem } from '@/components/landing/ui/layout/header/mega/MegaItem';
import { MegaMasterDetail } from '@/components/landing/ui/layout/header/mega/MegaMasterDetail';
import type { TMegaKey } from '@/types/landing/navigation';
import { MEGA } from '@/utils/data/landing/navigation';

export const MegaPanel = ({ id }: { id: TMegaKey }) => {
  const panel = MEGA[id];
  if (panel.kind === 'master') return <MegaMasterDetail id={id} families={panel.families} closing={panel.closing} />;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-10">
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 xl:grid-cols-3">
          {panel.items.map((item) => <MegaItem key={item.title} item={item} />)}
        </div>
        <MegaFeatured entry={panel.featured} />
      </div>
      <MegaClosing to={panel.closing} />
    </div>
  );
};
