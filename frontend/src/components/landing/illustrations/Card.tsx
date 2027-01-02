import type { ReactNode, Ref } from 'react';
import { ART_RADIUS, ART_SMALL } from '@/components/landing/illustrations/styles';
import { cn } from '@/utils/cn';

type TCardProps = { children: ReactNode; className?: string; title?: string; tag?: string; ref?: Ref<HTMLDivElement> };

// Tarjeta base de las ilustraciones, como la `Card` del panel (con sombra, porque flota). Todo en `em`: la pieza escala con su `font-size`.
export const Card = ({ children, className, title, tag, ref }: TCardProps) => (
  <div ref={ref} className={cn('border border-line bg-card p-[1.5em] text-left leading-snug text-main shadow-md', ART_RADIUS, className)}>
    {title && (
      <p className="mb-[1em] flex items-center justify-between gap-[1em] leading-none font-bold">
        {title}
        {tag && <span className={cn('font-normal text-secondary tabular-nums', ART_SMALL)}>{tag}</span>}
      </p>
    )}
    {children}
  </div>
);
