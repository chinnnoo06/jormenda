import { ART } from '@/components/landing/illustrations/artPieces';
import type { TArtName } from '@/types/landing/art';

export const Art = ({ name, className }: { name: TArtName; className?: string }) => {
  const Piece = ART[name][0];
  return <Piece className={className} />;
};
