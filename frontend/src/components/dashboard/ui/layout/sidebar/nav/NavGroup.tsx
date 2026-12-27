import type { TNavGroup } from '@/types/dashboard/navigation';
import { cn } from '@/utils/cn';
import { useSidebarCollapsed } from '../sidebarContext';
import { NavItem } from './NavItem';
import { NavSubgroup } from './NavSubgroup';

type TNavGroupProps = TNavGroup & {
  exactUrls?: string[];
};

export const NavGroup = ({ title, items, exactUrls = [] }: TNavGroupProps) => {
  const collapsed = useSidebarCollapsed();

  return (
    <div className="flex flex-col gap-2">
      <p className={cn('px-2 text-xs font-medium text-secondary lg:text-sm', collapsed && 'sr-only')}>{title}</p>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.url}>
            {item.items ? <NavSubgroup item={{ ...item, items: item.items }} /> : <NavItem item={item} exact={exactUrls.includes(item.url)} />}
          </li>
        ))}
      </ul>
    </div>
  );
};
