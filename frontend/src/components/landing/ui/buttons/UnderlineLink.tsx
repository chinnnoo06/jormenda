import { Link } from 'react-router';
import { cn } from '@/utils/cn';

type TUnderlineLinkProps = { children: string; href: string; className?: string };

// Enlace dentro de un texto, con su raya debajo; en hover (y con el foco) toma el color `brand` y la raya baja.
// Una URL externa abre en otra pestaña, igual que `LinkButton`.
export const UnderlineLink = ({ children, href, className }: TUnderlineLinkProps) => {
  const isExternal = /^https?:\/\//.test(href);

  return (
    <Link
      to={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={cn(
        'relative inline-block font-medium outline-none transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-current after:transition-transform after:duration-300 hover:text-brand hover:after:translate-y-1 focus-visible:text-brand focus-visible:after:translate-y-1',
        className,
      )}
    >
      {children}
    </Link>
  );
};
