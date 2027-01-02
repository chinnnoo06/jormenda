import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi2';
import { Link } from 'react-router';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import type { TResource } from '@/types/landing/resources';
import { cn } from '@/utils/cn';
import { RESOURCES } from '@/utils/data/landing/resources';
import { staggerItem, staggerParent } from '@/utils/motion/reveal';

type TResourceCardsProps = {
  id?: string;
  skip?: string;
  title?: string;
};

const TONES: Record<TResource['tone'], string> = {
  brand: 'bg-brand text-on-brand',
  ink: 'bg-main text-on-brand',
  pink: 'bg-brand/10 text-brand',
};

// Las tarjetas de los recursos. Con `skip` (la página de un recurso) muestra los tres que le siguen, para cerrar esa página.
export const ResourceCards = ({ id = 'recursos', skip, title }: TResourceCardsProps) => {
  const at = RESOURCES.findIndex((resource) => resource.href === skip);
  const items = skip ? [1, 2, 3].map((n) => RESOURCES[(at + n) % RESOURCES.length]) : RESOURCES;

  return (
    <section id={id} className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
      {title && <SectionTitle>{title}</SectionTitle>}
      <Reveal variants={staggerParent()}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((resource) => (
            <motion.li key={resource.href} variants={staggerItem} className={cn('min-w-0', skip && 'sm:max-lg:last:hidden')}>
              <Link to={resource.href} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card">
                <span aria-hidden="true" className={cn('flex h-48 items-end overflow-hidden p-6 lg:h-64 lg:p-12', TONES[resource.tone])}>
                  <span className="text-5xl leading-none font-semibold tracking-tight whitespace-nowrap transition-transform duration-300 group-hover:-translate-y-2 xl:text-7xl">
                    {resource.mark}
                  </span>
                </span>
                <span className="flex flex-1 flex-col gap-6 p-6 lg:p-12">
                  <span className="flex flex-col gap-2">
                    <span className="text-sm font-medium text-brand lg:text-base">{resource.kind}</span>
                    <SectionTitle size="card">{resource.title}</SectionTitle>
                    <span className="text-sm text-secondary lg:text-base">{resource.text}</span>
                  </span>
                  <span className="mt-auto flex items-center gap-2 text-sm font-medium transition-colors duration-300 group-hover:text-brand lg:text-base">
                    Abrir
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
