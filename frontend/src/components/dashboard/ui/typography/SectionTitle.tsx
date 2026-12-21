import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TSectionTitleProps = {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  size?: 'hero' | 'page' | 'section' | 'card';
  className?: string;
};

const SIZE = {
  hero: 'text-2xl font-bold tracking-tight lg:text-3xl',
  page: 'text-xl font-bold tracking-tight lg:text-2xl',
  section: 'text-base font-bold lg:text-lg',
  card: 'text-sm leading-none font-bold lg:text-base',
} as const;

export const SectionTitle = ({ children, as: Heading = 'h1', size = 'page', className = '' }: TSectionTitleProps) => (
  <Heading className={cn('text-main', SIZE[size], className)}>{children}</Heading>
);
