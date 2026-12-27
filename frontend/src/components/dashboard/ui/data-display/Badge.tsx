import type { ReactNode } from 'react';
import type { TBadgeTone } from '@/types/dashboard/badge';
import { cn } from '@/utils/cn';

type TBadgeProps = {
  tone: TBadgeTone;
  children: ReactNode;
  className?: string;
};

const TONE: Record<TBadgeTone, string> = {
  active: 'border-success/30 bg-success/10 text-success',
  alert: 'border-warning/30 bg-warning/10 text-warning',
  muted: 'border-line bg-surface text-secondary',
  primary: 'border-brand/30 bg-brand/10 text-brand',
};

// Estado: texto dentro de la etiqueta, nunca solo color.
export const Badge = ({ tone, children, className = '' }: TBadgeProps) => (
  <span className={cn('inline-flex h-6 w-fit shrink-0 items-center gap-2 rounded-xl border px-2 text-xs font-medium whitespace-nowrap lg:text-sm', TONE[tone], className)}>
    {children}
  </span>
);
