import { Art } from '@/components/landing/art/Art';
import { ART } from '@/components/landing/art/artPieces';
import type { TArtName } from '@/types/landing/art';

/** La pieza, tan grande como quepa en su contenedor. */
export function ArtFit({ name, max = 'calc(2.4*var(--landing-rem))' }: { name: TArtName; max?: string }) {
  const [, w, h] = ART[name];
  return (
    <div aria-hidden="true" className="absolute inset-0 [container-type:size]">
      <div className="flex size-full items-center justify-center" style={{ fontSize: `min(${max}, ${(88 / w).toFixed(2)}cqw, ${(86 / h).toFixed(2)}cqh)` }}><Art name={name} /></div>
    </div>
  );
}
