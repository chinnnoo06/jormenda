import type { CSSProperties } from 'react';
import { cn } from '@/utils/cn';
import { PHOTO_FOCUS } from '@/utils/data/landing/photos';
import { photoSources } from '@/utils/landing/photos';

type TPhotoProps = {
  name: string;
  alt?: string;
  sizes?: string;
  className?: string;
  eager?: boolean;
};

const CENTER = '50% 50%';

// Foto que llena su contenedor (que debe ser `relative`). El navegador baja solo el ancho que necesita (`srcSet` +
// `sizes`) y el recorte respeta el punto de interés de la foto (`PHOTO_FOCUS`).
export const Photo = ({ name, alt = '', sizes = '100vw', className, eager }: TPhotoProps) => {
  const focus = PHOTO_FOCUS[name] ?? CENTER;
  const [mobile, desktop] = typeof focus === 'string' ? [focus, focus] : focus;

  return (
    <img
      sizes={sizes}
      {...photoSources(name)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      style={{ '--focus': mobile, '--focus-lg': desktop } as CSSProperties}
      className={cn('absolute inset-0 size-full object-cover object-(--focus) lg:object-(--focus-lg)', className)}
    />
  );
};
