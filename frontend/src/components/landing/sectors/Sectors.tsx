import { SectorName } from '@/components/landing/sectors/SectorName';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionHeader } from '@/components/landing/ui/SectionHeader';
import { SECTORS } from '@/utils/data/landing/sectors';

// La lista grande de giros sin página propia: al pasar el puntero, la foto del giro lo sigue.
export const Sectors = () => (
  <section id="otros-giros" className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-12 px-4 lg:mt-32 lg:px-8">
    <SectionHeader
      layout="center"
      title="¿No ves el tuyo?"
      text={
        <>
          Si tu gente entra, descansa y sale, <strong>Jormenda también funciona para ti.</strong>
        </>
      }
    />
    <Reveal>
      <ul className="isolate flex flex-wrap items-baseline justify-center">
        {SECTORS.map(([name, image], i) => (
          <SectorName key={name} name={name} image={image} last={i === SECTORS.length - 1} />
        ))}
      </ul>
    </Reveal>
  </section>
);
