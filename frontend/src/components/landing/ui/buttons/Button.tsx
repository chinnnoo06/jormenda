import type { ComponentPropsWithRef } from 'react';
import { cn } from '@/utils/cn';
import { SlideLabel } from './SlideLabel';
import { BUTTON_BASE, BUTTON_SIZE, BUTTON_VARIANT, BUTTON_WIDTH } from './styles';
import type { TButtonSize, TButtonVariant, TButtonWidth } from './types';

type TButtonProps = Omit<ComponentPropsWithRef<'button'>, 'children'> & {
  children: string;
  variant?: TButtonVariant;
  size?: TButtonSize;
  width?: TButtonWidth;
};

// El botón de un formulario de la landing, igual que `LinkButton` (`type="submit"` por omisión).
export const Button = ({ children, variant = 'primary', size = 'lg', width = 'fit', type = 'submit', className, ...props }: TButtonProps) => (
  <button
    {...props}
    type={type}
    className={cn(BUTTON_BASE, BUTTON_SIZE[size], BUTTON_WIDTH[width], BUTTON_VARIANT[variant], 'cursor-pointer disabled:cursor-not-allowed disabled:opacity-60', className)}
  >
    <SlideLabel>{children}</SlideLabel>
  </button>
);
