import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi2';
import { Link } from 'react-router';
import { Photo } from '@/components/landing/ui/Photo';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionHeader } from '@/components/landing/ui/SectionHeader';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { cn } from '@/utils/cn';
import { SECTOR_CARDS } from '@/utils/data/landing/sectors';
import { staggerItem, staggerParent } from '@/utils/motion/reveal';

type TSectorCardsProps = {
  id?: string;
  skip?: string;
};

// Una tarjeta por giro. Con `skip` (la página de un giro) muestra los tres que le siguen, bajo «Más giros».
export const SectorCards = ({ id = 'giros', skip }: TSectorCardsProps) => {
  const at = SECTOR_CARDS.findIndex((sector) => sector.href === skip);
  const items = skip ? [1, 2, 3].map((n) => SECTOR_CARDS[(at + n) % SECTOR_CARDS.length]) : SECTOR_CARDS;

  return (
    <section id={id} className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
      {skip ? (
        <SectionTitle>Más giros</SectionTitle>
      ) : (
        <SectionHeader
          layout="split"
          title="Elige el tuyo"
          text={
            <>
              El registro es el mismo. <strong>Cambian las reglas que conviene conocer.</strong>
            </>
          }
        />
      )}
      <Reveal variants={staggerParent()}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((sector) => (
            <motion.li key={sector.href} variants={staggerItem} className={cn('min-w-0', skip && 'sm:max-lg:last:hidden')}>
              <Link to={sector.href} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card">
                <span className="relative block h-64 overflow-hidden lg:h-96">
                  <Photo name={sector.photo} alt={sector.alt} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
                </span>
                <span className="flex flex-1 flex-col gap-6 p-6 lg:p-12">
                  <span className="flex flex-col gap-2">
                    <SectionTitle size="card">{sector.name}</SectionTitle>
                    <span className="text-sm text-secondary lg:text-base">{sector.text}</span>
                  </span>
                  <span className="mt-auto flex items-center gap-2 text-sm font-medium transition-colors duration-300 group-hover:text-brand lg:text-base">
                    Ver giro
                    <HiArrowRight aria-hidden="true" className="size-4.5 transition-transform duration-300 group-hover:translate-x-1 lg:size-5" />
                  </span>
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};
