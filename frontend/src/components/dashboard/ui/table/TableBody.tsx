import type { ComponentProps } from 'react';
import { cn } from '@/utils/cn';

export const TableBody = ({ className, ...props }: ComponentProps<'tbody'>) => (
  <tbody className={cn('[&_tr:last-child]:border-b-0', className)} {...props} />
);
