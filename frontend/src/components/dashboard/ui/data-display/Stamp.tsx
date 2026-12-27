import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TStampProps = {
  children: ReactNode;
  className?: string;
};

// El sello de «registrado» del manual: en el color principal, uno por pantalla.
export const Stamp = ({ children, className }: TStampProps) => (
  <span className={cn('inline-flex items-center gap-2 rounded-full border-2 border-brand py-1 pr-4 pl-1 text-xs font-medium text-brand lg:text-sm', className)}>
    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand" aria-hidden>
      <svg viewBox="0 0 100 100" className="size-4">
        <path d="M64 41 V59 A18 18 0 0 1 28 59" fill="none" className="stroke-on-brand" strokeWidth="15" />
        <circle cx="64" cy="24.5" r="9" className="fill-on-brand" />
      </svg>
    </span>
    <span className="tabular-nums">{children}</span>
  </span>
);
