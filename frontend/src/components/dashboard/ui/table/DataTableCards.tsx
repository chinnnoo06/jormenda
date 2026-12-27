import { Fragment } from 'react';
import { type Cell, type Row, flexRender } from '@tanstack/react-table';
import { cn } from '@/utils/cn';
import { CardField } from './CardField';
import { CARD_BODY, CARD_FOOTER, CARD_HEADER, CARD_ITEM, CARD_LIST, CARD_TITLE } from './styles';

type TDataTableCardsProps<TData> = {
  rows: Row<TData>[];
  emptyText: string;
  className?: string;
};

const renderCell = <TData,>(cell: Cell<TData, unknown>) => flexRender(cell.column.columnDef.cell, cell.getContext());

// Las filas del DataTable como tarjetas (debajo de sm): el meta.card de cada columna dice dónde va su celda. Son las
// mismas celdas de la tabla, así que los enlaces, botones y campos de cada fila funcionan igual.
export const DataTableCards = <TData,>({ rows, emptyText, className }: TDataTableCardsProps<TData>) => (
  <ul className={cn(CARD_LIST, className)}>
    {rows.length ? (
      rows.map((row) => {
        const cells = row.getVisibleCells();
        const place = (cell: Cell<TData, unknown>) => cell.column.columnDef.meta?.card;
        const title = cells.filter((cell) => place(cell) === 'title');
        const badge = cells.filter((cell) => place(cell) === 'badge');
        const actions = cells.filter((cell) => place(cell) === 'actions');
        const fields = cells.filter((cell) => !place(cell) || place(cell) === 'full');

        return (
          <li key={row.id} className={CARD_ITEM}>
            <div className={CARD_HEADER}>
              <div className={CARD_TITLE}>
                {title.map((cell) => <Fragment key={cell.id}>{renderCell(cell)}</Fragment>)}
              </div>
              {badge.map((cell) => <div key={cell.id} className="shrink-0">{renderCell(cell)}</div>)}
            </div>
            {fields.length > 0 && (
              <dl className={CARD_BODY}>
                {fields.map((cell) => (
                  <CardField key={cell.id} label={cell.column.columnDef.meta?.title ?? cell.column.id} full={place(cell) === 'full'}>
                    {renderCell(cell)}
                  </CardField>
                ))}
              </dl>
            )}
            {/* Sin acciones en la fila (la celda regresa null), el pie queda vacío y no se muestra. */}
            <div className={cn(CARD_FOOTER, 'empty:hidden')}>
              {actions.map((cell) => <Fragment key={cell.id}>{renderCell(cell)}</Fragment>)}
            </div>
          </li>
        );
      })
    ) : (
      <li className={cn(CARD_ITEM, 'h-24 items-center justify-center p-4 text-center text-secondary')}>{emptyText}</li>
    )}
  </ul>
);
