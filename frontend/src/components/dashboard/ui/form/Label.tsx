import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TLabelProps = {
  htmlFor: string;
  children: ReactNode;
  className?: string;
  optional?: boolean;
};

export const Label = ({ htmlFor, children, className, optional }: TLabelProps) => (
  <label htmlFor={htmlFor} className={cn('text-xs leading-none font-medium text-main select-none lg:text-sm', className)}>
    {children}
    {optional && <span className="ml-2 font-normal text-secondary">(opcional)</span>}
  </label>
);
