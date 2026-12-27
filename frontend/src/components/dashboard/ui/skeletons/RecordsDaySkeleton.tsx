import { cn } from '@/utils/cn';
import { Skeleton } from '../shadcn/skeleton';
import { SKELETON_CONTROL, SKELETON_TEXT } from './styles';

type TRecordsDaySkeletonProps = {
  days?: number;
  records?: number;
};

// Las tarjetas por día (RecordsDayCard) mientras llegan las marcas, en dos columnas desde lg: el encabezado con el
// día, un renglón por marca (tipo, hora y botón) y el pie con su acción. Mismas medidas que la tarjeta.
export const RecordsDaySkeleton = ({ days = 4, records = 2 }: TRecordsDaySkeletonProps) => (
  <div className="grid gap-4 lg:grid-cols-2" role="status" aria-label="Cargando las marcas">
    {Array.from({ length: days }, (_, day) => (
      <div key={day} className="flex flex-col overflow-hidden rounded-xl border border-line bg-card">
        <div className="border-b border-line bg-surface px-4 py-4 lg:px-6">
          <Skeleton className={cn(SKELETON_TEXT, 'w-48 bg-card')} />
        </div>
        <div className="flex flex-col divide-y divide-line">
          {Array.from({ length: records }, (_, record) => (
            <div key={record} className="flex items-center gap-4 px-4 py-4 lg:px-6">
              <Skeleton className={cn(SKELETON_TEXT, 'w-24')} />
              <Skeleton className={cn(SKELETON_TEXT, 'w-12')} />
              <Skeleton className={cn(SKELETON_CONTROL, 'ml-auto w-28')} />
            </div>
          ))}
        </div>
        <div className="border-t border-line px-4 py-4 lg:px-6">
          <Skeleton className={cn(SKELETON_CONTROL, 'w-40')} />
        </div>
      </div>
    ))}
  </div>
);
