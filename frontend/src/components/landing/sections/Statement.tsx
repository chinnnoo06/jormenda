import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';

type TStatementProps = {
  id?: string;
  title: string;
  highlight: string;
  trail?: string;
  text: string;
};

// Un dato grande y solo, centrado y del tamaño de la portada (como `Deadline` del inicio): la cifra o la regla que hay que recordar de la página.
export const Statement = ({ id = 'dato', title, highlight, trail, text }: TStatementProps) => (
  <section id={id} className="mx-auto mt-24 w-full max-w-[1600px] px-4 lg:mt-32 lg:px-8">
    <Reveal className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center">
      <SectionTitle size="hero" as="h2" align="center" highlight={highlight} trail={trail}>{title}</SectionTitle>
      <p className="max-w-3xl text-base text-balance text-secondary lg:text-lg">{text}</p>
    </Reveal>
  </section>
);
