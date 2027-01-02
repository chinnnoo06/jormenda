import { useState } from 'react';
import { HiOutlineChevronRight } from 'react-icons/hi2';
import { MegaClosing } from '@/components/landing/ui/layout/header/mega/MegaClosing';
import { MegaFeatured } from '@/components/landing/ui/layout/header/mega/MegaFeatured';
import { MegaItem } from '@/components/landing/ui/layout/header/mega/MegaItem';
import type { TMegaKey, TNavFamily } from '@/types/landing/navigation';
import { cn } from '@/utils/cn';

type TMegaMasterDetailProps = {
  id: TMegaKey;
  families: TNavFamily[];
  closing: [string, string];
};

// Pestañas verticales: cada familia cambia los enlaces, la tarjeta destacada y el enlace de abajo al pasar el cursor o con el foco.
export const MegaMasterDetail = ({ id, families, closing }: TMegaMasterDetailProps) => {
  const [active, setActive] = useState(0);
  const family = families[active];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-[260px_minmax(0,1fr)_auto] items-start gap-6">
        <div role="tablist" aria-orientation="vertical" className="flex flex-col gap-2 border-r border-line pr-6">
          {families.map((f, i) => (
            <button
              key={f.label}
              type="button"
              role="tab"
              id={`md-tab-${id}-${i}`}
              aria-selected={i === active}
              aria-controls={`md-${id}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={cn(
                'flex cursor-pointer items-center gap-4 rounded-3xl px-4 py-2 text-left text-base font-medium outline-none transition-colors duration-300',
                i === active ? 'bg-brand/10 text-brand' : 'text-main',
              )}
            >
              <span className="flex-1">{f.label}</span>
              <HiOutlineChevronRight aria-hidden="true" className={cn('size-4.5', i !== active && 'text-secondary')} />
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id={`md-${id}`}
          aria-labelledby={`md-tab-${id}-${active}`}
          className="grid min-h-64 grid-cols-1 content-start gap-2 xl:grid-cols-[repeat(2,minmax(0,420px))]"
        >
          {family.items.map((item) => <MegaItem key={item.title} item={item} />)}
        </div>
        <MegaFeatured entry={family.featured} />
      </div>
      <MegaClosing to={family.closing ?? closing} />
    </div>
  );
};
