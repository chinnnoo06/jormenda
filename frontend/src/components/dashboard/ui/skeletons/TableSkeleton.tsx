import { cn } from '@/utils/cn';
import { Skeleton } from '../shadcn/skeleton';
import { TABLE_CELL_PADDING } from '../table/styles';
import { SKELETON_CONTROL, SKELETON_TEXT } from './styles';

type TTableSkeletonProps = {
  rows?: number;
  columns?: number;
  toolbar?: boolean;
};

export const TableSkeleton = ({ rows = 8, columns = 5, toolbar = true }: TTableSkeletonProps) => (
  <div className="flex flex-col gap-4" role="status" aria-label="Cargando la tabla">
    {toolbar && (
      <div className="flex items-center gap-2">
        <Skeleton className={cn(SKELETON_CONTROL, 'w-full sm:w-60 lg:w-64')} />
        <Skeleton className={cn(SKELETON_CONTROL, 'w-24 max-sm:hidden')} />
        <Skeleton className={cn(SKELETON_CONTROL, 'ml-auto w-28 max-lg:hidden')} />
      </div>
    )}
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
    <Skeleton className={cn(SKELETON_TEXT, 'w-32')} />
  </div>
);
