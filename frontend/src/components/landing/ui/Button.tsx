import { SiteLink } from '@/components/landing/ui/SiteLink';
import { cn } from '@/utils/cn';

const VARIANTS = {
  dark: 'bg-landing-ink text-landing-on-dark landing-hover:bg-landing-brand',
  primary: 'bg-landing-brand text-landing-on-dark landing-hover:bg-landing-brand-hover',
  light: 'bg-white text-landing-ink landing-hover:bg-landing-brand landing-hover:text-landing-on-dark',
};

const SIZES = {
  // Botones de la barra: su unidad es --landing-hu, no el rem.
  nav: 'h-[calc(4.62*var(--landing-hu))] px-[calc(2.4*var(--landing-hu))] text-[calc(1.6*var(--landing-hu))]/none [--label-h:calc(1.8*var(--landing-rem))]',
  default: 'px-24 py-15 text-[calc(1.6*var(--landing-rem))]/none [--label-h:calc(1.8*var(--landing-rem))] h-50',
  medium:
    'px-50 py-15 text-[calc(1.8*var(--landing-rem))]/none [--label-h:calc(2*var(--landing-rem))] max-md:h-50 md:py-22 max-md:px-24 max-md:text-[calc(1.6*var(--landing-rem))]',
  large:
    'px-43 py-22 text-[calc(2.4*var(--landing-rem))]/none [--label-h:calc(2.7*var(--landing-rem))] rounded-[calc(7.4*var(--landing-rem))] max-md:h-48 max-md:w-148 max-md:p-0 max-md:text-[calc(1.4*var(--landing-rem))]/none max-md:[--label-h:calc(1.8*var(--landing-rem))]',
};

/** Botón con el texto que se desliza hacia arriba en hover. */
export function Button({
  children,
  href = '/empezar',
  variant = 'dark',
  size = 'default',
  className,
  target,
}: {
  children: string;
  href?: string;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  className?: string;
  target?: string;
}) {
  return (
    <SiteLink
      href={href}
      target={target}
      className={cn(
        'group/btn inline-flex items-center justify-center rounded-[calc(5*var(--landing-rem))] border-[0.5px] border-transparent font-semibold whitespace-nowrap transition-colors duration-300 select-none focus-visible:outline-landing-ink',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
    >
      <span className="inline-flex h-(--label-h) items-start overflow-hidden">
        {/* La copia que entra en hover es CSS: ni el HTML ni los lectores de pantalla la repiten. */}
        <span
          data-label={children}
          className="flex flex-col items-center transition-transform duration-300 group-landing-hover/btn:-translate-y-1/2 after:flex after:h-(--label-h) after:shrink-0 after:items-center after:content-[attr(data-label)/'']"
        >
          <span className="flex h-(--label-h) shrink-0 items-center transition-opacity duration-300 group-landing-hover/btn:opacity-0">{children}</span>
        </span>
      </span>
    </SiteLink>
  );
}
