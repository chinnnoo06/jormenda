import { cn } from '@/utils/cn';
import { Skeleton } from '../shadcn/skeleton';
import { SKELETON_CARD, SKELETON_TEXT } from './styles';

export const WorkerSkeleton = () => (
  <div className="flex flex-col gap-6" role="status" aria-label="Cargando">
    <div className="flex flex-col gap-2">
      <Skeleton className="h-8 w-40" />
      <Skeleton className={cn(SKELETON_TEXT, 'w-56 max-w-full')} />
    </div>
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className={SKELETON_CARD}>
            <Skeleton className={cn(SKELETON_TEXT, 'w-20')} />
            <Skeleton className="h-8 w-16" />
          </div>
        ))}
      </div>
      <div className={SKELETON_CARD}>
        <Skeleton className={cn(SKELETON_TEXT, 'w-32')} />
        <Skeleton className="h-40 w-full" />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className={SKELETON_CARD}>
            <Skeleton className={cn(SKELETON_TEXT, 'w-28')} />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
      </div>
    </div>
  </div>
);
