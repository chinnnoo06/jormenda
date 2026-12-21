import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TFormSectionProps = {
  children: ReactNode;
  className?: string;
};

// Grupo de campos; si lleva título, el primer hijo es FormSectionTitle.
export const FormSection = ({ children, className }: TFormSectionProps) => (
  <fieldset className={cn('flex flex-col gap-4', className)}>{children}</fieldset>
);
