import type { ComponentProps } from 'react';
import { cn } from '@/utils/cn';

// La fila del encabezado no lleva hover.
export const TableHeader = ({ className, ...props }: ComponentProps<'thead'>) => (
  <thead className={cn('[&_tr]:hover:bg-transparent', className)} {...props} />
);
