import { useState, type ReactNode } from 'react';
import {
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type Table as TTable,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { HiOutlineChevronDown } from 'react-icons/hi2';
import { useCardLayout } from '@/hooks/dashboard/useCardLayout';
import { cn } from '@/utils/cn';
import { ActionButton } from '../buttons/ActionButton';
import { DataTableCards } from './DataTableCards';
import { Table } from './Table';
import { TableBody } from './TableBody';
import { TableCell } from './TableCell';
import { TableHeader } from './TableHeader';
import { TableHeaderCell } from './TableHeaderCell';
import { TableRow } from './TableRow';
import type { TDataTableFilter, TDataTableFilterOption } from './DataTableFacetedFilter';
import { DataTableToolbar, type TDataTableSearch } from './DataTableToolbar';

export type TDataTablePagination = {
  hasMore: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
  totalCount: number;
};

type TDataTableColumnFilter = {
  columnId: string;
  title: string;
  options: TDataTableFilterOption[];
};

type TDataTableProps<TData> = {
  columns: ColumnDef<TData>[];
  data: TData[];
  search?: TDataTableSearch;
  filters?: TDataTableFilter[];
  pagination?: TDataTablePagination;
  refreshing?: boolean;
  searchKey?: string;
  searchPlaceholder?: string;
  columnFilters?: TDataTableColumnFilter[];
  initialFilters?: ColumnFiltersState;
  pageSize?: number;
  enableRowSelection?: boolean;
  bulkActions?: (table: TTable<TData>) => ReactNode;
  emptyText?: string;
  hideToolbar?: boolean;
};

export const DataTable = <TData,>({
  columns,
  data,
  search,
  filters,
  pagination,
  refreshing = false,
  searchKey,
  searchPlaceholder,
  columnFilters: columnFilterOptions,
  initialFilters = [],
  pageSize = 10,
  enableRowSelection = false,
  bulkActions,
  emptyText = 'Sin resultados.',
  hideToolbar = false,
}: TDataTableProps<TData>) => {
  const [rowSelection, setRowSelection] = useState({});
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(initialFilters);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [visible, setVisible] = useState(pageSize);
  const cardLayout = useCardLayout();

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    state: { sorting, rowSelection, columnFilters, columnVisibility },
    enableRowSelection,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  // Modo local (searchKey y columnFilters): solo para las tablas que todavía usan datos de ejemplo.
  const searchColumn = searchKey ? table.getColumn(searchKey) : undefined;
  const toolbarSearch: TDataTableSearch | undefined =
    search ??
    (searchColumn && {
      value: (searchColumn.getFilterValue() as string) ?? '',
      onChange: (value) => searchColumn.setFilterValue(value),
      placeholder: searchPlaceholder,
    });
  const toolbarFilters: TDataTableFilter[] =
    filters ??
    (columnFilterOptions ?? []).flatMap(({ columnId, title, options }) => {
      const column = table.getColumn(columnId);
      if (!column) return [];
      return [
        {
          id: columnId,
          title,
          options,
          value: (column.getFilterValue() as string[]) ?? [],
          onChange: (value: string[]) => column.setFilterValue(value.length ? value : undefined),
        },
      ];
    });

  const rows = table.getRowModel().rows;
  const shown = pagination ? rows : rows.slice(0, visible);
  const total = pagination ? pagination.totalCount : rows.length;
  const hasMore = pagination ? pagination.hasMore : rows.length > visible;
  const loadMore = pagination ? pagination.onLoadMore : () => setVisible((value) => value + pageSize);
  const selectedCount = table.getFilteredSelectedRowModel().rows.length;

  return (
    <div className="flex flex-1 flex-col gap-4">
      {!hideToolbar && <DataTableToolbar table={table} search={toolbarSearch} filters={toolbarFilters} />}
      {/* En tarjetas cada fila lleva su propio borde: el contenedor solo atenúa mientras llega la consulta. */}
      <div
        aria-busy={refreshing || undefined}
        className={cn('transition-opacity duration-300', !cardLayout && 'overflow-hidden rounded-xl border border-line bg-card', refreshing && 'opacity-60')}
      >
        {cardLayout ? (
          <DataTableCards rows={shown} emptyText={emptyText} />
        ) : (
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHeaderCell
                      key={header.id}
                      colSpan={header.colSpan}
                      className={cn(header.column.columnDef.meta?.className, header.column.columnDef.meta?.thClassName)}
                    >
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHeaderCell>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {shown.length ? (
                shown.map((row) => (
                  <TableRow key={row.id} data-state={row.getIsSelected() ? 'selected' : undefined}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className={cn(cell.column.columnDef.meta?.className, cell.column.columnDef.meta?.tdClassName)}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center" className="h-24 text-secondary">
                    {emptyText}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-secondary lg:text-sm">
        <span className="tabular-nums">
          {enableRowSelection && selectedCount > 0 ? `${selectedCount} de ${total} seleccionados` : `Mostrando ${shown.length} de ${total}`}
        </span>
        {hasMore && (
          <ActionButton variant="ghost" onClick={loadMore} loading={pagination?.loadingMore}>
            <HiOutlineChevronDown aria-hidden />
            {pagination?.loadingMore ? 'Cargando…' : 'Cargar más'}
          </ActionButton>
        )}
      </div>
      {bulkActions?.(table)}
    </div>
  );
};
