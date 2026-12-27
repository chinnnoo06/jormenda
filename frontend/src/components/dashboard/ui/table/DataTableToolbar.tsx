import type { Table } from '@tanstack/react-table';
import { HiOutlineMagnifyingGlass, HiOutlineXMark } from 'react-icons/hi2';
import { ActionButton } from '../buttons/ActionButton';
import { Input } from '../form/Input';
import { DataTableFacetedFilter, type TDataTableFilter } from './DataTableFacetedFilter';
import { DataTableSortOptions } from './DataTableSortOptions';
import { DataTableViewOptions } from './DataTableViewOptions';

export type TDataTableSearch = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

type TDataTableToolbarProps<TData> = {
  table: Table<TData>;
  search?: TDataTableSearch;
  filters?: TDataTableFilter[];
};

export const DataTableToolbar = <TData,>({ table, search, filters = [] }: TDataTableToolbarProps<TData>) => {
  const isFiltered = !!search?.value || filters.some((filter) => filter.value.length > 0);
  const placeholder = search?.placeholder ?? 'Buscar…';

  const clear = () => {
    search?.onChange('');
    filters.forEach((filter) => filter.onChange([]));
  };

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex flex-1 flex-wrap items-center gap-2">
        {search && (
          <div className="relative w-full sm:w-60 lg:w-64">
            <HiOutlineMagnifyingGlass aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-secondary lg:size-4.5" />
            <Input placeholder={placeholder} value={search.value} onChange={(event) => search.onChange(event.target.value)} aria-label={placeholder} className="pl-10 lg:pl-12" />
          </div>
        )}
        {filters.map(({ id, ...filter }) => (
          <DataTableFacetedFilter key={id} {...filter} />
        ))}
        <DataTableSortOptions table={table} />
        {isFiltered && (
          <ActionButton variant="ghost" onClick={clear}>
            <HiOutlineXMark aria-hidden />
            Limpiar
          </ActionButton>
        )}
      </div>
      <DataTableViewOptions table={table} />
    </div>
  );
};
