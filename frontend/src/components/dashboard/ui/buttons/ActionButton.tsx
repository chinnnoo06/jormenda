import { cn } from '@/utils/cn';
import type { ComponentPropsWithRef } from 'react';
import type { TButtonVariant, TButtonWidth } from './types';
import { BUTTON_BASE, BUTTON_DISABLED, BUTTON_VARIANT, BUTTON_WIDTH } from './styles';

type TActionButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: TButtonVariant;
  width?: TButtonWidth;
  loading?: boolean;
};

export const ActionButton = ({
  children,
  variant = 'primary',
  width = 'fit',
  loading = false,
  disabled,
  className,
  type = 'button',
  ...props
}: TActionButtonProps) => (
  <button
    {...props}
    type={type}
    disabled={disabled || loading}
    aria-busy={loading || undefined}
    className={cn(BUTTON_BASE, BUTTON_WIDTH[width], BUTTON_VARIANT[variant], BUTTON_DISABLED, className)}
  >
    {children}
  </button>
);
