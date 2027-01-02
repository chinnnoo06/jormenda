import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import type { TMarkItem } from '@/types/landing/sections';
import { cn } from '@/utils/cn';
import { staggerItem, staggerParent } from '@/utils/motion/reveal';

type TBigNumbersProps = {
  id: string;
  title: string;
  text?: ReactNode;
  items: TMarkItem[];
  note?: ReactNode;
};

// Con cuatro, en una fila solo desde xl: a 1024 px «1 año» o «4 días» no cabían en su columna.
const COLS: Record<number, string> = { 3: 'lg:grid-cols-3', 4: 'xl:grid-cols-4' };

// Caja oscura con tres o cuatro cifras grandes (como `Stats` del inicio), que entran una por una.
// La descripción puede llevar `strong` para lo importante; `note` va debajo de la caja (fuente o un enlace).
export const BigNumbers = ({ id, title, text, items, note }: TBigNumbersProps) => (
  <section id={id} className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-4 px-4 lg:mt-32 lg:px-8">
    <div className="flex flex-col gap-12 rounded-3xl bg-main p-6 text-on-brand lg:gap-24 lg:p-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <SectionTitle tone="light" className="min-w-0 lg:w-7/12">{title}</SectionTitle>
        {text && (
          <p className="min-w-0 text-xl font-medium text-balance text-on-brand/80 lg:w-5/12 lg:text-end lg:text-2xl [&_strong]:font-medium [&_strong]:text-on-brand">{text}</p>
        )}
      </div>
      <Reveal variants={staggerParent()}>
        <ul className={cn('grid gap-8 sm:grid-cols-2', COLS[items.length])}>
          {items.map((item) => (
            <motion.li key={item.title} variants={staggerItem} className="flex flex-col gap-4 border-t border-on-brand/20 pt-6">
              <span className="text-6xl leading-none font-semibold tracking-tight text-brand tabular-nums lg:text-8xl">{item.mark}</span>
              <div className="flex flex-col gap-2">
                <SectionTitle size="card" tone="light">{item.title}</SectionTitle>
                <p className="text-sm text-on-brand/80 lg:text-base">{item.text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </Reveal>
    </div>
    {note && <p className="text-sm text-secondary lg:text-base">{note}</p>}
  </section>
);
