import { cn } from '@/utils/cn';
import { Skeleton } from '../shadcn/skeleton';
import { SKELETON_CARD, SKELETON_TEXT } from './styles';
import { TableSkeleton } from './TableSkeleton';

const BARS = [70, 82, 76, 88, 66, 34, 8];

export const DashboardSkeleton = () => (
  <div className="flex flex-col gap-4" role="status" aria-label="Cargando el inicio">
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className={SKELETON_CARD}>
          <div className="flex justify-between gap-2">
            <Skeleton className={cn(SKELETON_TEXT, 'w-24')} />
            <Skeleton className="size-4 lg:size-4.5" />
          </div>
          <Skeleton className="h-8 w-16" />
          <Skeleton className={cn(SKELETON_TEXT, 'w-28')} />
        </div>
      ))}
    </div>
    <div className="flex flex-col gap-4 lg:flex-row">
      <div className={cn(SKELETON_CARD, 'min-w-0 lg:w-4/7')}>
        <Skeleton className={cn(SKELETON_TEXT, 'w-56 max-w-full')} />
        <div className="flex h-72 items-end gap-4">
          {BARS.map((height, index) => (
            <Skeleton key={index} className="flex-1 rounded-b-none" style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
      <div className={cn(SKELETON_CARD, 'min-w-0 lg:w-3/7')}>
        <Skeleton className={cn(SKELETON_TEXT, 'w-40')} />
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="flex items-center gap-4">
            <Skeleton className="size-10 shrink-0 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className={cn(SKELETON_TEXT, 'w-1/2')} />
              <Skeleton className={cn(SKELETON_TEXT, 'w-3/4')} />
            </div>
          </div>
        ))}
      </div>
    </div>
    <TableSkeleton rows={5} toolbar={false} />
  </div>
);
