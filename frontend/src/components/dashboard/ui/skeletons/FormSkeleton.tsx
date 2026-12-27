import { cn } from '@/utils/cn';
import { Skeleton } from '../shadcn/skeleton';
import { SKELETON_CONTROL, SKELETON_TEXT } from './styles';

// Un formulario sin tarjeta mientras llegan sus datos (dentro de un modal o debajo de un título): campos y botón.
export const FormSkeleton = ({ fields = 2 }: { fields?: number }) => (
  <div className="flex w-full flex-col gap-4" role="status" aria-label="Cargando">
    {Array.from({ length: fields }, (_, index) => (
      <div key={index} className="flex flex-col gap-2">
        <Skeleton className={cn(SKELETON_TEXT, 'w-24')} />
        <Skeleton className={cn(SKELETON_CONTROL, 'w-full')} />
      </div>
    ))}
    <Skeleton className={cn(SKELETON_CONTROL, 'w-32')} />
  </div>
);
