import { Link, useLocation } from 'react-router';
import { HiOutlineEllipsisHorizontal } from 'react-icons/hi2';
import type { TBottomNav } from '@/types/dashboard/navigation';
import { cn } from '@/utils/cn';
import { CountBadge } from '../data-display/CountBadge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../shadcn/dropdown-menu';
import { FOCUS_RING } from '../styles';

type TBottomNavProps = TBottomNav & {
  /** Enlaces activos solo en su ruta exacta (p. ej. «Hoy» en /trabajador). */
  exactUrls?: string[];
};

const TAB = `flex w-full cursor-pointer flex-col items-center gap-2 rounded-xl px-2 py-2 text-xs whitespace-nowrap font-medium text-secondary transition-colors duration-300 hover:text-main lg:text-sm [&_svg]:size-5 ${FOCUS_RING}`;

const isActive = (pathname: string, url: string, exact: boolean) => pathname === url || (!exact && pathname.startsWith(`${url}/`));

export const BottomNav = ({ items, more = [], exactUrls = [] }: TBottomNavProps) => {
  const { pathname } = useLocation();
  const moreActive = more.some((link) => isActive(pathname, link.url, false));
  const moreCount = more.reduce((total, link) => total + Number(link.badge ?? 0), 0);

  return (
    <nav aria-label="Secciones" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
      {/* Sin scroll: de 3 a 5 pestañas con nombre corto; lo que no quepa va en «Más». */}
      <ul className="flex px-2">
        {items.map((item) => {
          const active = isActive(pathname, item.url, exactUrls.includes(item.url));

          return (
            <li key={item.url} className="min-w-16 flex-1">
              <Link to={item.url} aria-current={active ? 'page' : undefined} className={cn(TAB, active && 'text-brand hover:text-brand')}>
                <span className="relative">
                  <item.icon aria-hidden />
                  {item.badge && <CountBadge count={item.badge} className="absolute -top-2 left-4" />}
                </span>
                <span>{item.shortTitle ?? item.title}</span>
              </Link>
            </li>
          );
        })}

        {more.length > 0 && (
          <li className="min-w-16 flex-1">
            <DropdownMenu>
              <DropdownMenuTrigger className={cn(TAB, moreActive && 'text-brand hover:text-brand')}>
                <span className="relative">
                  <HiOutlineEllipsisHorizontal aria-hidden />
                  {moreCount > 0 && <CountBadge count={moreCount} className="absolute -top-2 left-4" />}
                </span>
                <span>Más</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="end" sideOffset={8} className="min-w-56">
                {more.map((link) => (
                  <DropdownMenuItem key={link.url} asChild>
                    <Link to={link.url} aria-current={isActive(pathname, link.url, false) ? 'page' : undefined}>
                      <link.icon aria-hidden />
                      {link.title}
                      {link.badge && <CountBadge count={link.badge} className="ml-auto" />}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
        )}
      </ul>
    </nav>
  );
};
