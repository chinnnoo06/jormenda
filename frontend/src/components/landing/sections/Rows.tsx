import type { ReactNode } from 'react';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionHeader } from '@/components/landing/ui/SectionHeader';

type TRowsProps = {
  id?: string;
  title: string;
  text?: ReactNode;
  items: [string, string][];
  note?: string;
  layout?: 'left' | 'split' | 'center';
};

// Renglones grandes: el nombre a la izquierda y su explicación a la derecha (uno sobre otro en el celular).
// El encabezado va en `split` por omisión: la descripción destacada a la derecha del título.
export const Rows = ({ id = 'renglones', title, text, items, note, layout = 'split' }: TRowsProps) => (
  <section id={id} className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
    <SectionHeader title={title} text={text} layout={layout} />
    <Reveal>
      <dl className="border-t border-line">
        {items.map(([name, detail]) => (
          <div key={name} className="flex flex-col gap-2 border-b border-line py-6 lg:flex-row lg:items-baseline lg:gap-8 lg:py-8">
            <dt className="text-xl font-semibold tracking-tight text-balance lg:w-1/2 lg:text-2xl">{name}</dt>
            <dd className="text-base text-secondary lg:w-1/2 lg:text-lg">{detail}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
    {note && <p className="max-w-5xl text-sm text-secondary lg:text-base">{note}</p>}
  </section>
);
