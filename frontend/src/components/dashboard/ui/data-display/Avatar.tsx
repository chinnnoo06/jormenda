import { cn } from '@/utils/cn';

type TAvatarProps = {
  initials: string;
  /** Foto opcional; sin foto se muestran las iniciales. */
  src?: string;
  alt?: string;
  /** sm: listas, tablas y header. lg: detalle, perfil y vista previa de una imagen. */
  size?: 'sm' | 'lg';
  shape?: 'circle' | 'square';
  className?: string;
};

const SIZE = {
  sm: 'size-8 text-xs lg:size-10 lg:text-sm',
  lg: 'size-14 text-sm lg:size-16 lg:text-base',
} as const;

const SHAPE = { circle: 'rounded-full', square: 'rounded-xl' } as const;

// Foto de una persona o logo de una empresa; sin imagen, sus iniciales sobre fondo gris.
export const Avatar = ({ initials, src, alt = '', size = 'sm', shape = 'circle', className = '' }: TAvatarProps) => {
  if (src) {
    return <img src={src} alt={alt} className={cn('shrink-0 object-cover', SIZE[size], SHAPE[shape], className)} />;
  }

  return (
    <span className={cn('grid shrink-0 place-items-center bg-surface font-medium text-secondary', SIZE[size], SHAPE[shape], className)} aria-hidden={!alt}>
      {initials}
    </span>
  );
};
