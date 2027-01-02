import type { ComponentPropsWithRef } from 'react';
import type { TButtonSize, TButtonVariant } from '@/components/landing/ui/buttons/types';
import { cn } from '@/utils/cn';
import { BUTTON_BASE, BUTTON_VARIANT } from './styles';

type TIconButtonProps = ComponentPropsWithRef<'button'> & {
  /** Obligatorio: el botón no tiene texto visible. */
  'aria-label': string;
  variant?: TButtonVariant;
  size?: TButtonSize;
};

// Cuadrado del alto de los botones de su tamaño. El icono va en children y toma su tamaño de aquí.
const SIZE: Record<TButtonSize, string> = {
  md: 'size-8 lg:size-9 [&_svg]:size-4 lg:[&_svg]:size-4.5',
  lg: 'size-12 lg:size-14 [&_svg]:size-5 lg:[&_svg]:size-5.5',
};

export const IconButton = ({ children, variant = 'light', size = 'lg', className, type = 'button', ...props }: TIconButtonProps) => (
  <button
    {...props}
    type={type}
    className={cn(BUTTON_BASE, BUTTON_VARIANT[variant], SIZE[size], 'cursor-pointer disabled:pointer-events-none disabled:opacity-50', className)}
  >
    {children}
  </button>
);
