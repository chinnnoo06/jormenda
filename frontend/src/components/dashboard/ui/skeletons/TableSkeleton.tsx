import { useCardLayout } from '@/hooks/dashboard/useCardLayout';
import { cn } from '@/utils/cn';
import { Skeleton } from '../shadcn/skeleton';
import { CARD_BODY, CARD_HEADER, CARD_ITEM, CARD_LIST, TABLE_CELL_PADDING } from '../table/styles';
import { SKELETON_CONTROL, SKELETON_TEXT } from './styles';

type TTableSkeletonProps = {
  rows?: number;
  columns?: number;
  toolbar?: boolean;
};

type TBodySkeletonProps = {
  rows: number;
  columns: number;
};

// Debajo de sm, tarjetas con la forma de las de DataTableCards: encabezado (título y estado) y renglones de datos.
const CardsSkeleton = ({ rows, columns }: TBodySkeletonProps) => (
  <ul className={CARD_LIST}>
    {Array.from({ length: Math.min(rows, 4) }, (_, row) => (
      <li key={row} className={CARD_ITEM}>
        <div className={CARD_HEADER}>
          <div className="flex w-full flex-col gap-1">
            <Skeleton className={cn(SKELETON_TEXT, 'w-1/2')} />
            <Skeleton className={cn(SKELETON_TEXT, 'w-1/3')} />
          </div>
          <Skeleton className="h-6 w-16 shrink-0" />
        </div>
        <div className={CARD_BODY}>
          {Array.from({ length: Math.max(columns - 2, 1) }, (_, field) => (
            <div key={field} className="flex items-center justify-between gap-4">
              <Skeleton className={cn(SKELETON_TEXT, 'w-20')} />
              <Skeleton className={cn(SKELETON_TEXT, 'w-16')} />
            </div>
          ))}
        </div>
      </li>
    ))}
  </ul>
);

const RowsSkeleton = ({ rows, columns }: TBodySkeletonProps) => (
  <div className="overflow-hidden rounded-xl border border-line bg-card">
    <div className="flex h-10 items-center border-b border-line">
      {Array.from({ length: columns }, (_, index) => (
        <div key={index} className={cn('flex-1', TABLE_CELL_PADDING)}>
          <Skeleton className={cn(SKELETON_TEXT, 'w-2/3')} />
        </div>
      ))}
    </div>
    {Array.from({ length: rows }, (_, row) => (
      <div key={row} className="flex items-center border-b border-line py-4 last:border-b-0">
        {Array.from({ length: columns }, (_, column) => (
          <div key={column} className={cn('flex-1', TABLE_CELL_PADDING)}>
            <Skeleton className={cn(SKELETON_TEXT, column === 0 ? 'w-3/4' : 'w-1/2')} />
          </div>
        ))}
      </div>
    ))}
  </div>
);

// La tabla mientras llegan sus datos; debajo de sm, como tarjetas (igual que el DataTable).
export const TableSkeleton = ({ rows = 8, columns = 5, toolbar = true }: TTableSkeletonProps) => {
  const cardLayout = useCardLayout();

  return (
    <div className="flex flex-col gap-4" role="status" aria-label="Cargando la tabla">
      {toolbar && (
        <div className="flex items-center gap-2">
          <Skeleton className={cn(SKELETON_CONTROL, 'w-full sm:w-60 lg:w-64')} />
          <Skeleton className={cn(SKELETON_CONTROL, 'w-24 max-sm:hidden')} />
          <Skeleton className={cn(SKELETON_CONTROL, 'ml-auto w-28 max-lg:hidden')} />
        </div>
      )}
      {cardLayout ? <CardsSkeleton rows={rows} columns={columns} /> : <RowsSkeleton rows={rows} columns={columns} />}
      <Skeleton className={cn(SKELETON_TEXT, 'w-32')} />
    </div>
  );
};
