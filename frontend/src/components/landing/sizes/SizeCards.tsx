import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi2';
import { Link } from 'react-router';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionHeader } from '@/components/landing/ui/SectionHeader';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import type { TSizeCard } from '@/types/landing/solutions';
import { cn } from '@/utils/cn';
import { SIZE_CARDS } from '@/utils/data/landing/sizePages';
import { staggerItem, staggerParent } from '@/utils/motion/reveal';

type TSizeCardsProps = {
  id?: string;
  skip?: string;
};

const TONES: Record<TSizeCard['tone'], string> = {
  brand: 'bg-brand text-on-brand',
  ink: 'bg-main text-on-brand',
  pink: 'bg-brand/10 text-brand',
};

// Una tarjeta por tamaño, con su fecha en grande (en 2 columnas: en 4, «Mayo 2027» y «Voluntario» no cabían). Con `skip` (la página de un tamaño) muestra los otros tres, bajo «Otros tamaños».
export const SizeCards = ({ id = 'tamanos', skip }: TSizeCardsProps) => {
  const items = skip ? SIZE_CARDS.filter((size) => size.href !== skip) : SIZE_CARDS;

  return (
    <section id={id} className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
      {skip ? (
        <SectionTitle>¿Son más o son menos?</SectionTitle>
      ) : (
        <SectionHeader
          layout="split"
          title="Busca el tuyo"
          text={
            <>
              Cuenta a las personas de tu centro de trabajo. <strong>Esa cifra decide tu fecha.</strong>
            </>
          }
        />
      )}
      <Reveal variants={staggerParent()}>
        <ul className={cn('grid gap-4 sm:grid-cols-2', skip && 'xl:grid-cols-3')}>
          {items.map((size) => (
            <motion.li key={size.href} variants={staggerItem} className={cn('min-w-0', skip && 'sm:max-xl:last:hidden')}>
              <Link to={size.href} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card">
                <span aria-hidden="true" className={cn('flex h-48 items-end overflow-hidden p-6 lg:h-64 lg:p-12', TONES[size.tone])}>
                  <span className="text-4xl leading-none font-semibold tracking-tight whitespace-nowrap transition-transform duration-300 group-hover:-translate-y-2 lg:text-6xl">
                    {size.mark}
                  </span>
                </span>
                <span className="flex flex-1 flex-col gap-6 p-6 lg:p-12">
                  <span className="flex flex-col gap-2">
                    <SectionTitle size="card">{size.size}</SectionTitle>
                    <span className="text-sm text-secondary lg:text-base">{size.text}</span>
                  </span>
                  <span className="mt-auto flex items-center gap-2 text-sm font-medium transition-colors duration-300 group-hover:text-brand lg:text-base">
                    Ver tamaño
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
