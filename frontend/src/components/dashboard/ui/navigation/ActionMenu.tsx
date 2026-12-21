import type { ReactNode } from 'react';
import { HiOutlineEllipsisHorizontal } from 'react-icons/hi2';
import { IconButton } from '../buttons/IconButton';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuShortcut, DropdownMenuTrigger } from '../shadcn/dropdown-menu';

type TActionMenuItem = {
  label: string;
  icon?: ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
  tone?: 'default' | 'danger';
};

type TActionMenuProps = {
  label: string;
  items: TActionMenuItem[];
};

// Menú de acciones de una fila (los tres puntos), como el de la tabla de usuarios de la referencia.
export const ActionMenu = ({ label, items }: TActionMenuProps) => (
  <DropdownMenu modal={false}>
    <DropdownMenuTrigger asChild>
      <IconButton aria-label={label} className="data-[state=open]:bg-surface">
        <HiOutlineEllipsisHorizontal aria-hidden />
      </IconButton>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="w-56">
      {items.map((item) => (
        <DropdownMenuItem key={item.label} disabled={item.disabled} onClick={item.onSelect} variant={item.tone === 'danger' ? 'destructive' : 'default'}>
          {item.label}
          {item.icon && <DropdownMenuShortcut>{item.icon}</DropdownMenuShortcut>}
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);
