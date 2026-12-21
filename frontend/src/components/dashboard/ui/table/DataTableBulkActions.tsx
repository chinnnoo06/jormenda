import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import type { Table } from '@tanstack/react-table';
import { HiOutlineXMark } from 'react-icons/hi2';
import { cn } from '@/utils/cn';
import { IconButton } from '../buttons/IconButton';
import { CountBadge } from '../data-display/CountBadge';
import { Separator } from '../shadcn/separator';
import { Tooltip, TooltipContent, TooltipTrigger } from '../shadcn/tooltip';
import { FOCUS_RING } from '../styles';

type TDataTableBulkActionsProps<TData> = {
  table: Table<TData>;
  entityName: string;
  children: ReactNode;
};

const DROPDOWN_SLOT = '[data-slot="dropdown-menu-trigger"], [data-slot="dropdown-menu-content"]';

export const DataTableBulkActions = <TData,>({ table, entityName, children }: TDataTableBulkActionsProps<TData>) => {
  const selectedCount = table.getFilteredSelectedRowModel().rows.length;
  const toolbarRef = useRef<HTMLDivElement>(null);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    if (selectedCount === 0) return;
    queueMicrotask(() => setAnnouncement(`${selectedCount} ${entityName} seleccionados. Hay acciones disponibles.`));
    const timer = setTimeout(() => setAnnouncement(''), 3000);
    return () => clearTimeout(timer);
  }, [selectedCount, entityName]);

  // Flechas, Inicio y Fin mueven el foco entre los botones; Esc quita la selección, salvo que venga de un menú abierto.
  const handleKeyDown = (event: KeyboardEvent) => {
    const buttons = Array.from(toolbarRef.current?.querySelectorAll('button') ?? []);
    if (!buttons.length) return;
    const current = buttons.findIndex((button) => button === document.activeElement);
    const focusAt = (index: number) => {
      event.preventDefault();
      buttons[(index + buttons.length) % buttons.length]?.focus();
    };

    if (event.key === 'ArrowRight') focusAt(current + 1);
    else if (event.key === 'ArrowLeft') focusAt(current - 1);
    else if (event.key === 'Home') focusAt(0);
    else if (event.key === 'End') focusAt(buttons.length - 1);
    else if (event.key === 'Escape') {
      const target = event.target as HTMLElement;
      if (target.closest(DROPDOWN_SLOT) || (document.activeElement as HTMLElement | null)?.closest(DROPDOWN_SLOT)) return;
      event.preventDefault();
      table.resetRowSelection();
    }
  };

  if (selectedCount === 0) return null;

  return (
    <>
      <div aria-live="polite" aria-atomic="true" role="status" className="sr-only">
        {announcement}
      </div>
      <div
        ref={toolbarRef}
        role="toolbar"
        aria-label={`Acciones para ${selectedCount} ${entityName} seleccionados`}
        aria-describedby="bulk-actions-description"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className={cn('sticky bottom-20 z-30 flex w-fit items-center gap-2 self-center rounded-xl border border-line bg-card p-2 shadow-md md:bottom-6', FOCUS_RING)}
      >
        <Tooltip>
          <TooltipTrigger asChild>
            <IconButton variant="outline" onClick={() => table.resetRowSelection()} aria-label="Quitar selección">
              <HiOutlineXMark aria-hidden />
            </IconButton>
          </TooltipTrigger>
          <TooltipContent>Quitar selección (Esc)</TooltipContent>
        </Tooltip>
        <Separator orientation="vertical" className="h-6" />
        <div id="bulk-actions-description" className="flex items-center gap-2 text-xs whitespace-nowrap text-main lg:text-sm">
          <CountBadge count={selectedCount} />
          <span>
            <span className="max-sm:hidden">{entityName} </span>
            seleccionados
          </span>
        </div>
        <Separator orientation="vertical" className="h-6" />
        {children}
      </div>
    </>
  );
};
