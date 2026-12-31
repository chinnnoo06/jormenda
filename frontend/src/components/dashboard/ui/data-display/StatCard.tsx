import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { PANEL_PADDING } from '../styles';
import { Tooltip, TooltipContent, TooltipTrigger } from '../shadcn/tooltip';

type TStatCardProps = {
  label: string;
  value: ReactNode;
  caption?: ReactNode;
  icon?: ReactNode;
  /** Qué significa la tabular-nums (se ve al pasar el cursor por el icono). */
  hint?: string;
  /** Una sola tabular-nums por vista va en rojo: la que hay que mirar (solo la tabular-nums; el icono siempre en secondary). */
  highlight?: boolean;
  className?: string;
  style?: CSSProperties;
};

// Tarjeta de métrica: título, icono, tabular-nums y una línea de contexto.
export const StatCard = ({ label, value, caption, icon, hint, highlight = false, className = '', style }: TStatCardProps) => {
  const iconNode = icon && <span className="[&_svg]:size-4 lg:[&_svg]:size-4.5">{icon}</span>;

  return (
    <div style={style} className={cn('flex flex-col gap-2 rounded-xl border border-line bg-card text-main', PANEL_PADDING, className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium lg:text-sm">{label}</p>
        {hint && iconNode ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <button type="button" className="flex cursor-help text-secondary outline-none transition-colors duration-300 hover:text-main focus-visible:text-main" aria-label={hint}>{iconNode}</button>
            </TooltipTrigger>
            <TooltipContent className="max-w-60">{hint}</TooltipContent>
          </Tooltip>
        ) : (
          <span className="flex text-secondary">{iconNode}</span>
        )}
      </div>
      <div className={cn('tabular-nums text-xl font-bold lg:text-2xl', highlight && 'text-brand')}>{value}</div>
      {caption && <div className="text-xs text-secondary lg:text-sm">{caption}</div>}
    </div>
  );
};
