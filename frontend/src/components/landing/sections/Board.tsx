import { Art } from '@/components/landing/art/Art';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import type { TArtName } from '@/types/landing/art';

/** Tablero con varias piezas flotando a distinta velocidad. */
export function Board({ pieces }: { pieces: [TArtName, TArtName, TArtName] }) {
  return (
    <ScrollVar offset={['start end', 'end start']} className="relative mt-50 flex items-center justify-center gap-60 overflow-hidden rounded-landing-card-sm bg-linear-to-b from-landing-badge to-landing-lilac py-60 md:mt-80 md:h-720 md:rounded-landing-card md:py-0">
      <div aria-hidden="true" className="text-[calc(1.6*var(--landing-rem))] [transform:translateY(calc(calc(9*var(--landing-rem))-calc(14*var(--landing-rem))*var(--p,0)))] max-md:hidden"><Art name={pieces[0]} /></div>
      <div aria-hidden="true" className="text-[calc(1.35*var(--landing-rem))] md:text-[calc(1.8*var(--landing-rem))]"><Art name={pieces[1]} /></div>
      <div aria-hidden="true" className="text-[calc(1.6*var(--landing-rem))] [transform:translateY(calc(calc(-9*var(--landing-rem))+calc(14*var(--landing-rem))*var(--p,0)))] max-md:hidden"><Art name={pieces[2]} /></div>
    </ScrollVar>
  );
}
