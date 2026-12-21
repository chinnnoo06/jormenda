import type { ComponentProps } from 'react';
import { cn } from '@/utils/cn';

function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="skeleton" className={cn('animate-pulse rounded-xl bg-surface motion-reduce:animate-none', className)} {...props} />;
}

export { Skeleton };
