import type { ReactNode } from 'react';
import { HiCheck, HiXMark } from 'react-icons/hi2';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionHeader } from '@/components/landing/ui/SectionHeader';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { cn } from '@/utils/cn';
import { fadeUpScale } from '@/utils/motion/reveal';

type TCompareProps = {
  id?: string;
  title: string;
  text?: ReactNode;
  no: [string, string[]];
  yes: [string, string[]];
  note?: string;
};

// Encabezado centrado y dos columnas para comparar: a la izquierda lo de hoy (blanca, con taches) y a la derecha lo de Jormenda (roja, con palomitas).
export const Compare = ({ id = 'comparacion', title, text, no, yes, note }: TCompareProps) => (
  <section id={id} className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
    <SectionHeader title={title} text={text} layout="center" />
    <Reveal variants={fadeUpScale} className="flex flex-col gap-4 lg:flex-row">
      {[no, yes].map(([name, items], index) => {
        const isYes = index === 1;
        const Icon = isYes ? HiCheck : HiXMark;

        return (
          <div key={name} className={cn('flex min-w-0 flex-col gap-6 rounded-3xl p-6 lg:w-1/2 lg:p-12', isYes ? 'bg-brand text-on-brand' : 'bg-card')}>
            <SectionTitle size="card" tone={isYes ? 'light' : 'dark'}>{name}</SectionTitle>
            <ul className="flex flex-col gap-4 text-sm lg:text-base">
              {items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="flex h-[1lh] shrink-0 items-center">
                    <Icon className={cn('size-4.5 lg:size-5', !isYes && 'text-secondary')} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </Reveal>
    {note && <p className="text-sm text-secondary lg:text-base">{note}</p>}
  </section>
);
