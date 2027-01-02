import type { TButtonSize, TButtonVariant, TButtonWidth } from './types';

// Estilos compartidos por los botones de la landing. Con el teclado, el foco se ve igual que el hover (sin anillo).
export const BUTTON_BASE =
  'group/btn inline-flex shrink-0 items-center justify-center rounded-3xl leading-none font-medium whitespace-nowrap transition-colors duration-300 outline-none select-none';

export const BUTTON_VARIANT: Record<TButtonVariant, string> = {
  primary: 'bg-brand text-on-brand hover:bg-brand-hover focus-visible:bg-brand-hover',
  dark: 'bg-main text-on-brand hover:bg-brand focus-visible:bg-brand',
  light: 'bg-card text-main hover:bg-main hover:text-on-brand focus-visible:bg-main focus-visible:text-on-brand',
  outline: 'border border-main text-main hover:border-brand hover:bg-brand hover:text-on-brand focus-visible:border-brand focus-visible:bg-brand focus-visible:text-on-brand',
  // Sobre un video o una foto de color (el rojo de `brand`): negro, y en hover blanco para no perderse en el fondo.
  overlay: 'bg-main text-on-brand hover:bg-card hover:text-main focus-visible:bg-card focus-visible:text-main',
};

// `md` en el header y el menú (el mismo tamaño que los botones del dashboard); `lg` dentro de las secciones.
export const BUTTON_SIZE: Record<TButtonSize, string> = {
  md: 'h-8 px-4 text-xs lg:h-9 lg:text-sm',
  lg: 'h-12 px-6 text-base lg:h-14 lg:px-8 lg:text-lg',
};

export const BUTTON_WIDTH: Record<TButtonWidth, string> = {
  fit: 'w-fit',
  full: 'w-full',
  responsive: 'w-full small:w-fit',
};
