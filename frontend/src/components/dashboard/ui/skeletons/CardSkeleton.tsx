import { cn } from '@/utils/cn';
import { Skeleton } from '../shadcn/skeleton';
import { SKELETON_CARD, SKELETON_CONTROL, SKELETON_TEXT } from './styles';

// Una tarjeta con formulario mientras llegan sus datos: título, descripción, campos y botón.
export const CardSkeleton = ({ fields = 2 }: { fields?: number }) => (
  <div className={SKELETON_CARD} role="status" aria-label="Cargando">
    <div className="flex flex-col gap-1">
      <Skeleton className={cn(SKELETON_TEXT, 'w-32')} />
      <Skeleton className={cn(SKELETON_TEXT, 'w-64 max-w-full')} />
    </div>
    {Array.from({ length: fields }, (_, index) => (
      <div key={index} className="flex flex-col gap-2">
        <Skeleton className={cn(SKELETON_TEXT, 'w-24')} />
        <Skeleton className={cn(SKELETON_CONTROL, 'w-full')} />
      </div>
    ))}
    <Skeleton className={cn(SKELETON_CONTROL, 'w-32')} />
  </div>
);
