import { Art } from '@/components/landing/illustrations/Art';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import type { TArtName } from '@/types/landing/art';

/** Tablero con varias piezas flotando a distinta velocidad. */
export function Board({ pieces }: { pieces: [TArtName, TArtName, TArtName] }) {
  return (
    <ScrollVar offset={['start end', 'end start']} className="relative mt-12.5 flex items-center justify-center gap-15 overflow-hidden rounded-landing-card-sm bg-linear-to-b from-brand/15 to-brand/10 py-15 md:mt-20 md:h-180 md:rounded-landing-card md:py-0">
      <div aria-hidden="true" className="text-[16px] [transform:translateY(calc(90px-140px*var(--p,0)))] max-md:hidden"><Art name={pieces[0]} /></div>
      <div aria-hidden="true" className="text-[13.5px] md:text-[18px]"><Art name={pieces[1]} /></div>
      <div aria-hidden="true" className="text-[16px] [transform:translateY(calc(-90px+140px*var(--p,0)))] max-md:hidden"><Art name={pieces[2]} /></div>
    </ScrollVar>
  );
}
