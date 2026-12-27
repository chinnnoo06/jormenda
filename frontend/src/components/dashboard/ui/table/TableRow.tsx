import type { ComponentProps } from 'react';
import { cn } from '@/utils/cn';

// data-state="selected" la marca como elegida (DataTable con selección de filas).
export const TableRow = ({ className, ...props }: ComponentProps<'tr'>) => (
  <tr className={cn('group border-b border-line transition-colors duration-300 hover:bg-surface data-[state=selected]:bg-surface', className)} {...props} />
);
