import { motion } from 'framer-motion';
import { ArtFit } from '@/components/landing/illustrations/ArtFit';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import type { TArtCard } from '@/types/landing/sections';
import { cn } from '@/utils/cn';
import { staggerItem, staggerParent } from '@/utils/motion/reveal';

type TArtCardsProps = {
  id?: string;
  title?: string;
  highlight?: string;
  titleSize?: 'section' | 'hero';
  items: TArtCard[];
};

// Columnas según cuántas tarjetas lleve la sección.
const COLUMNS: Record<number, string> = {
  2: 'md:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'sm:grid-cols-2 xl:grid-cols-4',
};

// Tarjetas blancas con una pieza animada arriba (medida en `em`: su tamaño sale del texto). El título queda fijo; las tarjetas entran.
// `titleSize="hero"` para una sección que se presenta con un título grande, como `Power` en el inicio.
export const ArtCards = ({ id = 'tarjetas', title, highlight, titleSize = 'section', items }: TArtCardsProps) => (
  <section id={id} className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
    {title && (
      <SectionTitle size={titleSize} as="h2" highlight={highlight} className="max-w-5xl">
        {title}
      </SectionTitle>
    )}
    <Reveal variants={staggerParent()}>
      <ul className={cn('grid gap-4', COLUMNS[items.length] ?? COLUMNS[3])}>
        {items.map((item) => (
          <motion.li key={item.title} variants={staggerItem} className="group flex min-w-0 flex-col overflow-hidden rounded-3xl bg-card">
            <div aria-hidden="true" className="relative h-72 overflow-hidden transition-colors duration-300 group-hover:bg-brand/10 lg:h-96">
              <ArtFit name={item.art} max="14px" />
            </div>
            <div className="flex flex-col gap-2 p-6 lg:p-12">
              <SectionTitle size="card">{item.title}</SectionTitle>
              <p className="text-sm text-secondary lg:text-base">{item.text}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </Reveal>
  </section>
);
