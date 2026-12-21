import { Link, useLocation } from 'react-router';
import type { TNavSubgroup } from '@/types/navigation';
import { cn } from '@/utils/cn';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../../../shadcn/dropdown-menu';
import { SidebarTooltip } from '../SidebarTooltip';
import { SIDEBAR_ITEM, SIDEBAR_ITEM_ACTIVE, SIDEBAR_ITEM_COLLAPSED } from '../styles';

type TNavSubgroupDropdownProps = {
  item: TNavSubgroup;
};

export const NavSubgroupDropdown = ({ item }: TNavSubgroupDropdownProps) => {
  const { pathname } = useLocation();
  const active = item.items.some((sub) => sub.url === pathname);

  return (
    <DropdownMenu>
      <SidebarTooltip label={item.title}>
        <DropdownMenuTrigger aria-label={item.title} className={cn(SIDEBAR_ITEM, SIDEBAR_ITEM_COLLAPSED, active && SIDEBAR_ITEM_ACTIVE)}>
          <item.icon aria-hidden />
        </DropdownMenuTrigger>
      </SidebarTooltip>
      <DropdownMenuContent side="right" align="start" sideOffset={8}>
        <DropdownMenuLabel>{item.title}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {item.items.map((sub) => (
          <DropdownMenuItem key={sub.url} asChild>
            <Link to={sub.url} aria-current={sub.url === pathname ? 'page' : undefined}>
              {sub.icon && <sub.icon aria-hidden />}
              {sub.title}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
