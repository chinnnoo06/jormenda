import { Art } from '@/components/landing/illustrations/Art';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import type { TArtName } from '@/types/landing/art';

type TBoardProps = {
  pieces: [TArtName, TArtName, TArtName];
};

// Tablero con tres piezas del producto; las de los lados se mueven en sentidos contrarios con el scroll (solo desde lg).
// Va como pieza de `CenterHero`, que ya lo separa del texto.
export const Board = ({ pieces }: TBoardProps) => (
  <ScrollVar
    offset={['start end', 'end start']}
    className="relative flex items-center justify-center gap-16 overflow-hidden rounded-3xl bg-linear-to-b from-brand/15 to-brand/10 py-16 lg:h-180 lg:py-0"
  >
    <div aria-hidden="true" className="text-base transform-[translateY(calc(90px-140px*var(--p,0)))] max-lg:hidden motion-reduce:transform-none">
      <Art name={pieces[0]} />
    </div>
    <div aria-hidden="true" className="text-sm lg:text-lg">
      <Art name={pieces[1]} />
    </div>
    <div aria-hidden="true" className="text-base transform-[translateY(calc(-90px+140px*var(--p,0)))] max-lg:hidden motion-reduce:transform-none">
      <Art name={pieces[2]} />
    </div>
  </ScrollVar>
);
