import { cn } from '@/utils/cn';
import type { ComponentPropsWithRef } from 'react';
import { BUTTON_BASE, BUTTON_DISABLED, BUTTON_VARIANT } from './styles';

type TIconButtonProps = ComponentPropsWithRef<'button'> & {
  /** Obligatorio: el botón no tiene texto visible. */
  'aria-label': string;
  variant?: 'ghost' | 'outline';
};

// Cuadrado del mismo alto que los botones con texto. El icono va en children; su tamaño lo pone BUTTON_BASE.
export const IconButton = ({ children, variant = 'ghost', className, type = 'button', ...props }: TIconButtonProps) => (
  <button {...props} type={type} className={cn(BUTTON_BASE, 'size-8 px-0 lg:size-9', BUTTON_VARIANT[variant], BUTTON_DISABLED, className)}>
    {children}
  </button>
);
