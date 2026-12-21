import type { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { cn } from '@/utils/cn';
import { LinkButton } from '../ui/buttons/LinkButton';
import { Select } from '../ui/form/Select';

export type TSettingsNavItem = { title: string; href: string; icon: ReactNode };

type TSettingsNavProps = {
  items: TSettingsNavItem[];
};

// Menú de ajustes: lista desplegable en el celular, fila de botones que baja de renglón si no caben en pantallas medianas y columna a la izquierda en escritorio.
export const SettingsNav = ({ items }: TSettingsNavProps) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <div className="md:hidden">
        <Select aria-label="Sección de ajustes" value={pathname} onChange={(event) => navigate(event.target.value)}>
          {items.map((item) => (
            <option key={item.href} value={item.href}>
              {item.title}
            </option>
          ))}
        </Select>
      </div>
      <nav aria-label="Ajustes" className="hidden flex-wrap gap-2 md:flex lg:flex-col lg:flex-nowrap">
        {items.map((item) => (
          <LinkButton
            key={item.href}
            href={item.href}
            variant="ghost"
            aria-current={pathname === item.href ? 'page' : undefined}
            className={cn('justify-start lg:w-full', pathname === item.href && 'bg-surface')}
          >
            {item.icon}
            {item.title}
          </LinkButton>
        ))}
      </nav>
    </>
  );
};
