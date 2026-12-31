import { Link } from 'react-router';
import { cn } from '@/utils/cn';
import type { TButtonSize, TButtonVariant, TButtonWidth } from './types';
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
      <span className="inline-flex h-[1.25em] items-start overflow-hidden">
        {/* La copia que entra en hover es CSS: ni el HTML ni los lectores de pantalla la repiten. */}
        <span
          data-label={children}
          className="flex flex-col items-center transition-transform duration-300 group-hover/btn:-translate-y-1/2 group-focus-visible/btn:-translate-y-1/2 after:flex after:h-[1.25em] after:shrink-0 after:items-center after:content-[attr(data-label)/'']"
        >
          <span className="flex h-[1.25em] shrink-0 items-center transition-opacity duration-300 group-hover/btn:opacity-0 group-focus-visible/btn:opacity-0">{children}</span>
        </span>
      </span>
    </Link>
  );
};
