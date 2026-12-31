import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { SOURCE_STPS } from '@/utils/data/landing/law';

// La primera fecha obligatoria del registro electrónico.
export const Deadline = () => {
  return (
    <section id="fecha" className="mx-auto mt-24 w-full max-w-[1700px] px-4 lg:mt-32 lg:px-8">
      <Reveal className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center">
        <SectionTitle size="hero" as="h2" highlight="1 de mayo de 2027">Las empresas grandes lo necesitan desde el</SectionTitle>
        <p className="max-w-3xl text-base text-balance text-secondary lg:text-lg">
          Con 251 trabajadores o más. A las demás les toca después, según su tamaño. {SOURCE_STPS}
        </p>
      </Reveal>
    </section>
  );
};
