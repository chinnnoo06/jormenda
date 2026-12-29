import { SectorName } from '@/components/landing/sections/SectorName';
import { SECTORS, SECTORS_TITLE } from '@/utils/data/landing/sectors';

export function Sectors() {
  return (
    <section id="lista-de-giros" className="mt-96 md:mt-200">
      <div className="landing-shell">
        <h2 className="mb-30 text-center text-[calc(2*var(--landing-rem))]/[1.3] md:mb-57 md:text-[calc(3.2*var(--landing-rem))]/[1.3] font-medium">{SECTORS_TITLE}</h2>
        <ul className="flex flex-wrap items-baseline justify-center">
          {SECTORS.map(([name, image], i) => (
            <SectorName key={name} name={name} image={image} last={i === SECTORS.length - 1} />
          ))}
        </ul>
      </div>
    </section>
  );
}
