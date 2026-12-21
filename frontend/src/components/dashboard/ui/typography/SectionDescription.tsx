import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TSectionDescriptionProps = {
  children: ReactNode;
  variant?: 'brand' | 'secondary' | 'warning';
  className?: string;
};

const COLOR = {
  brand: 'text-brand',
  secondary: 'text-secondary',
  warning: 'text-warning',
} as const;

// Bloque: puede llevar varios párrafos (p. ej. en AuthResult).
export const SectionDescription = ({ children, variant = 'secondary', className = '' }: TSectionDescriptionProps) => (
  <div className={cn('flex flex-col gap-2 text-xs leading-relaxed lg:text-sm', COLOR[variant], className)}>{children}</div>
);
