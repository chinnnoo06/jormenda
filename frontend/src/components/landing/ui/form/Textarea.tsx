import type { ComponentPropsWithRef } from 'react';
import { cn } from '@/utils/cn';
import { INPUT_BASE } from './styles';

type TTextareaProps = ComponentPropsWithRef<'textarea'>;

export const Textarea = ({ className, rows = 3, ...props }: TTextareaProps) => (
  <textarea {...props} rows={rows} className={cn(INPUT_BASE, 'min-h-24 resize-none py-4', className)} />
);
