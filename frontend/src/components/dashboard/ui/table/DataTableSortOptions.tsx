import type { Table } from '@tanstack/react-table';
import { HiOutlineArrowDown, HiOutlineArrowsUpDown, HiOutlineArrowUp } from 'react-icons/hi2';
import { ActionButton } from '../buttons/ActionButton';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../shadcn/dropdown-menu';

type TDataTableSortOptionsProps<TData> = {
  table: Table<TData>;
};

type TSortDirection = 'asc' | 'desc';

// En tarjetas no hay encabezados: ordenar se elige aquí, con las mismas columnas que se ordenan desde el encabezado
// de la tabla (las que usan DataTableColumnHeader: encabezado como función y orden permitido).
export const DataTableSortOptions = <TData,>({ table }: TDataTableSortOptionsProps<TData>) => {
  const columns = table.getAllLeafColumns().filter((column) => column.getCanSort() && column.getIsVisible() && typeof column.columnDef.header === 'function');
  if (!columns.length) return null;

  const [sorted] = table.getState().sorting;
  const direction: TSortDirection | '' = sorted ? (sorted.desc ? 'desc' : 'asc') : '';

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <ActionButton variant="outline" className="sm:hidden">
          <HiOutlineArrowsUpDown aria-hidden />
          Ordenar
        </ActionButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-48">
        <DropdownMenuLabel>Ordenar por</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={sorted?.id ?? ''} onValueChange={(id) => table.setSorting([{ id, desc: sorted?.desc ?? false }])}>
          {columns.map((column) => (
            <DropdownMenuRadioItem key={column.id} value={column.id}>
              {column.columnDef.meta?.title ?? column.id}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={direction} onValueChange={(value) => sorted && table.setSorting([{ id: sorted.id, desc: value === 'desc' }])}>
          <DropdownMenuRadioItem value="asc" disabled={!sorted}>
            <HiOutlineArrowUp aria-hidden />
            Ascendente
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="desc" disabled={!sorted}>
            <HiOutlineArrowDown aria-hidden />
            Descendente
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
