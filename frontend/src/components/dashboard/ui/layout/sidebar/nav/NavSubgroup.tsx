import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { HiOutlineChevronRight } from 'react-icons/hi2';
import type { TNavSubgroup } from '@/types/navigation';
import { cn } from '@/utils/cn';
import { useSidebarCollapsed } from '../sidebarContext';
import { SIDEBAR_ITEM, SIDEBAR_ITEM_ACTIVE } from '../styles';
import { NavSubgroupDropdown } from './NavSubgroupDropdown';

type TNavSubgroupProps = {
  item: TNavSubgroup;
};

export const NavSubgroup = ({ item }: TNavSubgroupProps) => {
  const { pathname } = useLocation();
  const collapsed = useSidebarCollapsed();
  const [open, setOpen] = useState(() => item.items.some((sub) => sub.url === pathname));

  if (collapsed) return <NavSubgroupDropdown item={item} />;

  return (
    <>
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className={SIDEBAR_ITEM}>
        <item.icon aria-hidden />
        <span className="truncate">{item.title}</span>
        <HiOutlineChevronRight aria-hidden className={cn('ml-auto transition-transform duration-300', open && 'rotate-90')} />
      </button>
      <div inert={!open} className={cn('grid transition-[grid-template-rows,opacity] duration-300', open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
        <div className="min-h-0 overflow-hidden">
          <ul className="ml-4 flex flex-col gap-2 border-l border-line pt-2 pl-2">
            {item.items.map((sub) => (
              <li key={sub.url}>
                <Link
                  to={sub.url}
                  aria-current={sub.url === pathname ? 'page' : undefined}
                  className={cn(SIDEBAR_ITEM, sub.url === pathname && SIDEBAR_ITEM_ACTIVE)}
                >
                  {sub.icon && <sub.icon aria-hidden />}
                  <span className="truncate">{sub.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};
