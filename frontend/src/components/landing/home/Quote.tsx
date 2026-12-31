import { WipeText } from '@/components/landing/ui/WipeText';

export const Quote = () => {
  return (
    <section id="frase" className="mx-auto mt-24 w-full max-w-[1700px] px-4 lg:mt-32 lg:px-8">
      <WipeText
        parts={[
          { text: 'Entradas marcadas, descansos anotados, salidas', image: 'sello' },
          {
            text: 'a su hora y correcciones que los dos aceptan. Jormenda guarda la jornada completa, para que ninguna semana termine en discusión con tu gente',
            image: 'estado',
          },
        ]}
        className="text-4xl leading-tight font-medium sm:text-5xl md:text-6xl lg:text-7xl"
      />
    </section>
  );
};
