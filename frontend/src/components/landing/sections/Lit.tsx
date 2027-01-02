import { WipeText } from '@/components/landing/ui/WipeText';
import type { TWipePart } from '@/types/landing/wipe';

type TLitProps = {
  id?: string;
  children?: string;
  parts?: TWipePart[];
};

// La frase que se enciende con el scroll: una por página como máximo, siempre como segundo bloque.
// `children` para una frase sola; `parts` cuando lleva rojo o imágenes dentro (como la del inicio).
export const Lit = ({ id = 'frase', children, parts }: TLitProps) => (
  <section id={id} className="mx-auto mt-24 w-full max-w-[1600px] px-4 lg:mt-32 lg:px-8">
    <WipeText parts={parts ?? [{ text: children ?? '' }]} className="text-3xl leading-tight font-medium md:text-4xl lg:text-5xl xl:text-6xl" />
  </section>
);
