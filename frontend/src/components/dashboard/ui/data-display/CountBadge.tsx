import { cn } from '@/utils/cn';

type TCountBadgeProps = {
  count: string | number;
  className?: string;
};

// Contador rojo de pendientes (correcciones por revisar, notificaciones sin leer).
export const CountBadge = ({ count, className }: TCountBadgeProps) => (
  <span className={cn('grid h-4 min-w-4 shrink-0 place-items-center rounded-full bg-brand text-xs leading-none font-medium text-on-brand lg:h-6 lg:min-w-6 lg:text-sm', className)}>
    {count}
  </span>
);
