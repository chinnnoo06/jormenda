import type { TButtonVariant, TButtonWidth } from './types';

// Estilos compartidos por los botones del dashboard (ActionButton, LinkButton, IconButton).
// El foco con teclado se ve igual que el hover: cada variante repite su hover en `focus-visible:`.
export const BUTTON_BASE =
  'inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-transparent px-4 text-xs font-medium whitespace-nowrap outline-none transition-colors duration-300 lg:h-9 lg:text-sm [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4 lg:[&_svg:not([class*=size-])]:size-4.5';

export const BUTTON_VARIANT: Record<TButtonVariant, string> = {
  primary: 'bg-brand text-on-brand shadow-xs hover:bg-brand-hover focus-visible:bg-brand-hover',
  secondary: 'bg-surface text-main shadow-xs hover:bg-surface/70 focus-visible:bg-surface/70',
  outline: 'border-line bg-card text-main shadow-xs hover:bg-surface focus-visible:bg-surface',
  danger: 'bg-warning text-on-brand shadow-xs hover:bg-warning/90 focus-visible:bg-warning/90',
  ghost: 'text-main hover:bg-surface focus-visible:bg-surface',
  success: 'bg-success text-on-brand shadow-xs hover:bg-success/90 focus-visible:bg-success/90',
};

export const BUTTON_WIDTH: Record<TButtonWidth, string> = {
  fit: 'w-fit',
  full: 'w-full',
  responsive: 'w-full small:w-fit',
};

export const BUTTON_DISABLED = 'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50';
