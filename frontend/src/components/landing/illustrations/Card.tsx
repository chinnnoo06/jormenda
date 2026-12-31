import type { ReactNode, Ref } from 'react';
import { cn } from '@/utils/cn';

type TCardProps = { children: ReactNode; className?: string; title?: string; tag?: string; ref?: Ref<HTMLDivElement> };

// Tarjeta base de las ilustraciones. Las medidas van en `em`: la ilustración entera escala con su `font-size`.
export const Card = ({ children, className, title, tag, ref }: TCardProps) => (
  <div ref={ref} className={cn('rounded-xl border border-line bg-card p-[1.4em] text-left leading-snug text-main shadow-md', className)}>
    {title && (
      <p className="mb-[1em] flex items-center justify-between gap-[1em] font-semibold">
        {title}
        {tag && <span className="text-[0.8em] font-normal text-secondary tabular-nums">{tag}</span>}
      </p>
    )}
    {children}
  </div>
);
