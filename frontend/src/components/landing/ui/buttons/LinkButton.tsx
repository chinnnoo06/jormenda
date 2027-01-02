import { Link } from 'react-router';
import { cn } from '@/utils/cn';
import type { TButtonSize, TButtonVariant, TButtonWidth } from './types';
import { SlideLabel } from './SlideLabel';
import { BUTTON_BASE, BUTTON_SIZE, BUTTON_VARIANT, BUTTON_WIDTH } from './styles';

type TLinkButtonProps = {
  href: string;
  children: string;
  variant?: TButtonVariant;
  size?: TButtonSize;
  width?: TButtonWidth;
  ariaLabel?: string;
  className?: string;
};

// Enlace con forma de botón: en hover (y con el foco) el texto se desliza hacia arriba. Una URL externa abre en otra pestaña y un
// archivo (Word, Excel, calendario) se descarga.
export const LinkButton = ({ href, children, variant = 'primary', size = 'lg', width = 'fit', ariaLabel, className }: TLinkButtonProps) => {
  const isExternal = /^https?:\/\//.test(href);
  const isFile = /\.(xlsx|docx|ics)$/.test(href);

  return (
    <Link
      to={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      reloadDocument={isFile}
      download={isFile || undefined}
      aria-label={ariaLabel}
      className={cn(BUTTON_BASE, BUTTON_SIZE[size], BUTTON_WIDTH[width], BUTTON_VARIANT[variant], className)}
    >
      <SlideLabel>{children}</SlideLabel>
    </Link>
  );
};
