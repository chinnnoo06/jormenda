import type { ComponentProps } from 'react';
import { cn } from '@/utils/cn';

// El borde y las esquinas los pone quien la contiene (Card con flush o DataTable).
type TTableProps = ComponentProps<'table'> & {
  containerClassName?: string;
};

export const Table = ({ className, containerClassName, ...props }: TTableProps) => (
  <div className={cn('scrollbar-thin relative w-full overflow-x-auto', containerClassName)}>
    <table className={cn('tabular-nums w-full caption-bottom text-xs text-main lg:text-sm', className)} {...props} />
  </div>
);
