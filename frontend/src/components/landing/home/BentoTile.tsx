import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export function BentoTile({ className, children }: { className?: string; children: ReactNode }) {
  return <article className={cn('relative flex flex-col justify-between gap-34 overflow-hidden rounded-landing-card-sm p-24 md:rounded-landing-card md:p-44 lg:min-h-520', className)}>{children}</article>;
}
