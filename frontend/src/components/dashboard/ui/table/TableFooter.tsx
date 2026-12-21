import type { ComponentProps } from 'react';
import { cn } from '@/utils/cn';

// Totales.
export const TableFooter = ({ className, ...props }: ComponentProps<'tfoot'>) => (
  <tfoot className={cn('border-t border-line bg-surface font-medium [&_tr]:border-b-0 [&_tr]:hover:bg-transparent', className)} {...props} />
);
