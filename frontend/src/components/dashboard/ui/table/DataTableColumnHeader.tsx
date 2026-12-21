import type { Column } from '@tanstack/react-table';
import { HiOutlineArrowDown, HiOutlineArrowUp, HiOutlineChevronUpDown, HiOutlineEyeSlash } from 'react-icons/hi2';
import { cn } from '@/utils/cn';
import { ActionButton } from '../buttons/ActionButton';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../shadcn/dropdown-menu';

type TDataTableColumnHeaderProps<TData, TValue> = {
  column: Column<TData, TValue>;
  title: string;
  className?: string;
};

export const DataTableColumnHeader = <TData, TValue>({ column, title, className }: TDataTableColumnHeaderProps<TData, TValue>) => {
  if (!column.getCanSort()) return <div className={className}>{title}</div>;

  const sorted = column.getIsSorted();
  const SortIcon = sorted === 'desc' ? HiOutlineArrowDown : sorted === 'asc' ? HiOutlineArrowUp : HiOutlineChevronUpDown;

  return (
    <div className={cn('flex items-center', className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <ActionButton variant="ghost" className="-ml-2 px-2 text-secondary data-[state=open]:bg-surface">
            {title}
            <SortIcon aria-hidden className="size-4" />
          </ActionButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onClick={() => column.toggleSorting(false)}>
            <HiOutlineArrowUp aria-hidden />
            Ascendente
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => column.toggleSorting(true)}>
            <HiOutlineArrowDown aria-hidden />
            Descendente
          </DropdownMenuItem>
          {column.getCanHide() && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => column.toggleVisibility(false)}>
                <HiOutlineEyeSlash aria-hidden />
                Ocultar
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
