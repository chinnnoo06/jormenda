import { Link, useLocation } from 'react-router';
import type { TNavLink } from '@/types/dashboard/navigation';
import { cn } from '@/utils/cn';
import { CountBadge } from '../../../data-display/CountBadge';
import { SidebarTooltip } from '../SidebarTooltip';
import { useSidebarCollapsed } from '../sidebarContext';
import { SIDEBAR_ITEM, SIDEBAR_ITEM_ACTIVE, SIDEBAR_ITEM_COLLAPSED } from '../styles';

type TNavItemProps = {
  item: TNavLink;
  /** Activo solo en su ruta exacta, no en las de abajo (p. ej. «Hoy» en /trabajador). */
  exact?: boolean;
};

// Enlace suelto de la barra lateral; plegada, solo el icono con tooltip.
export const NavItem = ({ item, exact = false }: TNavItemProps) => {
  const { pathname } = useLocation();
  const collapsed = useSidebarCollapsed();
  const active = pathname === item.url || (!exact && pathname.startsWith(`${item.url}/`));

  return (
    <SidebarTooltip label={item.title}>
      <Link
        to={item.url}
        aria-current={active ? 'page' : undefined}
        aria-label={collapsed ? item.title : undefined}
        className={cn(SIDEBAR_ITEM, collapsed && SIDEBAR_ITEM_COLLAPSED, active && SIDEBAR_ITEM_ACTIVE)}
      >
        <item.icon aria-hidden />
        {!collapsed && <span className="truncate">{item.title}</span>}
        {!collapsed && item.badge && <CountBadge count={item.badge} className="ml-auto" />}
      </Link>
    </SidebarTooltip>
  );
};
