import { cn } from '@/utils/cn';
import { PHOTO_FOCUS } from '@/utils/data/landing/photos';
import { photoSources } from '@/utils/landing/photos';

/** Foto que llena su contenedor (que debe ser `relative`). */
export function Photo({ name, alt = '', sizes = '100vw', className, eager }: { name: string; alt?: string; sizes?: string; className?: string; eager?: boolean }) {
  return (
    <img
      sizes={sizes}
      {...photoSources(name)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      className={cn('absolute inset-0 size-full object-cover', PHOTO_FOCUS[name], className)}
    />
  );
}
