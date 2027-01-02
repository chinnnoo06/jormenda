import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';

type TDuoProps = {
  id?: string;
  photo: string;
  alt: string;
  a: string;
  b: string;
  focus?: string;
};

// Foto ancha con dos frases en esquinas opuestas, que se acercan con el scroll.
export const Duo = ({ id = 'frases', photo, alt, a, b, focus }: TDuoProps) => (
  <section id={id} className="mx-auto mt-24 w-full max-w-[1600px] px-4 lg:mt-32 lg:px-8">
    <ScrollVar
      offset={['start end', 'end start']}
      className="relative h-120 overflow-hidden rounded-3xl text-4xl leading-tight font-semibold tracking-tight text-on-brand sm:text-5xl md:text-6xl lg:h-[80svh] lg:text-7xl"
    >
      <Photo name={photo} alt={alt} className={focus} />
      <div aria-hidden="true" className="absolute inset-0 bg-main/45" />
      <p className="absolute top-6 left-6 max-w-[10ch] lg:top-12 lg:left-12 lg:transform-[translateY(calc(50px-100px*var(--p,0)))] motion-reduce:transform-none">{a}</p>
      <p className="absolute right-6 bottom-6 max-w-[10ch] text-right lg:right-12 lg:bottom-12 lg:transform-[translateY(calc(-50px+100px*var(--p,0)))] motion-reduce:transform-none">{b}</p>
    </ScrollVar>
  </section>
);
