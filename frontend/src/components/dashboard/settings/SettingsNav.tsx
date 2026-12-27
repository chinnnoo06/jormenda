import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import type { TSettingsNavItem } from '@/types/dashboard/navigation';
import { cn } from '@/utils/cn';
import { LinkButton } from '../ui/buttons/LinkButton';

// Menú de ajustes: un renglón que se desliza debajo de sm, fila que baja de renglón si no caben y columna a la izquierda en escritorio.
// Debajo de sm: pb-2 separa la barra de scroll de los botones.
export const SettingsNav = ({ items }: { items: TSettingsNavItem[] }) => {
  const { pathname } = useLocation();
  const nav = useRef<HTMLElement>(null);

  // Centra la pestaña activa en el renglón deslizable; sin mover la página (scrollIntoView también la movería).
  useEffect(() => {
    const container = nav.current;
    const active = container?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!container || !active) return;
    const containerBox = container.getBoundingClientRect();
    const activeBox = active.getBoundingClientRect();
    container.scrollLeft += activeBox.left - containerBox.left - (containerBox.width - activeBox.width) / 2;
  }, [pathname]);

  return (
    <nav
      ref={nav}
      aria-label="Ajustes"
      className="flex gap-2 scrollbar-thin overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0 lg:flex-col lg:flex-nowrap"
    >
      {items.map((item) => (
        <LinkButton
          key={item.href}
          href={item.href}
          variant="ghost"
          aria-current={pathname === item.href ? 'page' : undefined}
          className={cn('justify-start lg:w-full', pathname === item.href && 'bg-surface')}
        >
          <item.icon aria-hidden />
          {item.title}
        </LinkButton>
      ))}
    </nav>
  );
};
