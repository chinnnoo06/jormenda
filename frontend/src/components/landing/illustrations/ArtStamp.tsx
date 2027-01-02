import type { ReactNode } from 'react';
import { ART_SMALL } from '@/components/landing/illustrations/styles';
import { cn } from '@/utils/cn';

// El `Stamp` del panel (el sello de «registrado» del manual) medido en `em`.
export const ArtStamp = ({ children }: { children: ReactNode }) => (
  <span className={cn('inline-flex animate-landing-pop items-center gap-[0.5em] rounded-full border-2 border-brand py-[0.25em] pr-[1em] pl-[0.25em] font-medium text-brand', ART_SMALL)}>
    <span aria-hidden="true" className="grid size-[1.75em] shrink-0 place-items-center rounded-full bg-brand">
      <svg viewBox="0 0 100 100" className="size-[1.2em]">
        <path d="M64 41 V59 A18 18 0 0 1 28 59" fill="none" className="stroke-on-brand" strokeWidth="15" />
        <circle cx="64" cy="24.5" r="9" className="fill-on-brand" />
      </svg>
    </span>
    <span className="tabular-nums">{children}</span>
  </span>
);
