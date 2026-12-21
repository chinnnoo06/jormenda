import type { Table } from '@tanstack/react-table';
import { HiOutlineAdjustmentsHorizontal } from 'react-icons/hi2';
import { ActionButton } from '../buttons/ActionButton';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../shadcn/dropdown-menu';

type TDataTableViewOptionsProps<TData> = {
  table: Table<TData>;
};

export const DataTableViewOptions = <TData,>({ table }: TDataTableViewOptionsProps<TData>) => (
  <DropdownMenu modal={false}>
    <DropdownMenuTrigger asChild>
      <ActionButton variant="outline" className="ml-auto max-lg:hidden">
        <HiOutlineAdjustmentsHorizontal aria-hidden />
        Columnas
      </ActionButton>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="min-w-40">
      <DropdownMenuLabel>Mostrar columnas</DropdownMenuLabel>
      <DropdownMenuSeparator />
      {table
        .getAllColumns()
        .filter((column) => typeof column.accessorFn !== 'undefined' && column.getCanHide())
        .map((column) => (
          <DropdownMenuCheckboxItem key={column.id} checked={column.getIsVisible()} onCheckedChange={(value) => column.toggleVisibility(!!value)}>
            {column.columnDef.meta?.title ?? column.id}
          </DropdownMenuCheckboxItem>
        ))}
    </DropdownMenuContent>
  </DropdownMenu>
);
