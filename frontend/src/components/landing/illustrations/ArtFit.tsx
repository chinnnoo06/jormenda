import { Art } from '@/components/landing/illustrations/Art';
import { ART } from '@/components/landing/illustrations/artPieces';
import type { TArtName } from '@/types/landing/art';

// La pieza, tan grande como quepa en su contenedor.
export const ArtFit = ({ name, max = '24px' }: { name: TArtName; max?: string }) => {
  const [, w, h] = ART[name];
  return (
    <div aria-hidden="true" className="absolute inset-0 @container-size">
      <div className="flex size-full items-center justify-center" style={{ fontSize: `min(${max}, ${(88 / w).toFixed(2)}cqw, ${(86 / h).toFixed(2)}cqh)` }}><Art name={name} /></div>
    </div>
  );
};
