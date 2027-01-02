import { useState } from 'react';
import { HiOutlineArrowLongRight } from 'react-icons/hi2';
import { Link } from 'react-router';
import { MobileCardLinks } from '@/components/landing/ui/layout/header/mobile/MobileCardLinks';
import { MobileDrill } from '@/components/landing/ui/layout/header/mobile/MobileDrill';
import { MobileIcon } from '@/components/landing/ui/layout/header/mobile/MobileIcon';
import type { TMegaKey } from '@/types/landing/navigation';
import { cn } from '@/utils/cn';
import { MEGA } from '@/utils/data/landing/navigation';

const LINK = 'flex items-center gap-2 rounded-3xl text-sm outline-none transition-colors duration-300 hover:text-brand focus-visible:text-brand';

export const MobileLevel = ({ id }: { id: TMegaKey }) => {
  const panel = MEGA[id];
  const [family, setFamily] = useState<number | null>(null);
  if (panel.kind !== 'master') return <MobileCardLinks items={[...panel.items, panel.featured]} />;

  return (
    <ul>
      {panel.families.map((f, i) => (
        <li key={f.label} className="border-b border-line last:border-b-0">
          <MobileDrill
            icon={f.featured.icon}
            open={family === i}
            onToggle={() => setFamily(family === i ? null : i)}
          >
            {f.label}
          </MobileDrill>
          {family === i && (
            <ul className="flex animate-landing-level flex-col gap-2 pb-2 pl-4">
              {f.items.map((item) => (
                <li key={item.title}>
                  <Link to={item.href} className={LINK}>
                    <MobileIcon name={item.icon} />
                    {item.title}
                  </Link>
                </li>
              ))}
              {f.closing && (
                <li>
                  <Link to={f.closing[1]} className={cn(LINK, 'font-medium')}>
                    {f.closing[0]}
                    <HiOutlineArrowLongRight aria-hidden="true" className="size-4.5" />
                  </Link>
                </li>
              )}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
};
