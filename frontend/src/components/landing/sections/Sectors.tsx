import { SectorName } from '@/components/landing/sections/SectorName';
import { SECTORS, SECTORS_TITLE } from '@/utils/data/landing/sectors';
import { LANDING_SHELL } from '@/components/landing/ui/styles';

export function Sectors() {
  return (
    <section id="lista-de-giros" className="mt-24 md:mt-50">
      <div className={LANDING_SHELL}>
        <h2 className="mb-7.5 text-center text-[20px]/[1.3] md:mb-14.25 md:text-[32px]/[1.3] font-medium">{SECTORS_TITLE}</h2>
        <ul className="flex flex-wrap items-baseline justify-center">
          {SECTORS.map(([name, image], i) => (
            <SectorName key={name} name={name} image={image} last={i === SECTORS.length - 1} />
          ))}
        </ul>
      </div>
    </section>
  );
}
