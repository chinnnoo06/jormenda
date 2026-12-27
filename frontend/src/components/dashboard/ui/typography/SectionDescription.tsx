import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TSectionDescriptionProps = {
  children: ReactNode;
  variant?: 'brand' | 'secondary' | 'warning';
  /** page: debajo del título de una página (PageHeading, AuthHeading). */
  size?: 'default' | 'page';
  className?: string;
};

const COLOR = {
  brand: 'text-brand',
  secondary: 'text-secondary',
  warning: 'text-warning',
} as const;

const SIZE = {
  default: 'text-xs lg:text-sm',
  page: 'text-sm lg:text-base',
} as const;

// Bloque: recibe sus propios <p> (uno o varios, como en AuthResult).
export const SectionDescription = ({ children, variant = 'secondary', size = 'default', className = '' }: TSectionDescriptionProps) => (
  <div className={cn('flex flex-col gap-2 leading-relaxed', SIZE[size], COLOR[variant], className)}>{children}</div>
);
