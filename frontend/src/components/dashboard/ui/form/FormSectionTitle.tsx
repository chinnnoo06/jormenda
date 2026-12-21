import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TFormSectionTitleProps = {
  children: ReactNode;
  className?: string;
};

export const FormSectionTitle = ({ children, className }: TFormSectionTitleProps) => (
  <legend className={cn('mb-4 text-base font-medium text-main lg:text-lg', className)}>{children}</legend>
);
