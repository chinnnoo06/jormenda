import { cn } from '@/utils/cn';

// Las medidas del panel pasadas a `em` (1em = el texto normal de la pieza), para que cada ilustración escale con su sección.
export const ART_RADIUS = 'rounded-[0.85em]';
export const ART_SMALL = 'text-[0.85em]';
export const ART_TINY = 'text-[0.75em]';
export const ART_FIGURE = 'text-[3.5em] leading-none font-bold tracking-tight tabular-nums';
export const ART_FIGURE_MD = 'text-[2.5em] leading-none font-bold tracking-tight tabular-nums';
export const ART_FIGURE_SM = 'text-[1.75em] leading-none font-bold tabular-nums';

// Lo que aparece en un paso del bucle: sube un poco y se hace visible.
export const appear = (on: boolean) => cn('transition-all duration-300', on ? 'opacity-100' : 'translate-y-[0.5em] opacity-0');
