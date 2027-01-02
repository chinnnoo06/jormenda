import { useId, useState } from 'react';
import { HiPlus } from 'react-icons/hi2';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import type { TFaqItem } from '@/types/landing/sections';
import { cn } from '@/utils/cn';

type TFaqProps = {
  id?: string;
  title?: string;
  description?: string;
  items: TFaqItem[];
};

// Preguntas en acordeón: una abierta a la vez (la primera, al entrar). Desde `lg`, el encabezado va a la izquierda y se queda fijo
// bajo el header mientras se bajan las preguntas. El encabezado no anima; la lista entra.
export const Faq = ({ id = 'preguntas', title = 'Preguntas frecuentes', description, items }: TFaqProps) => {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id={id} className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:flex-row lg:items-start lg:px-8">
      <div className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-30 lg:w-5/12">
        <p className="text-sm font-medium text-brand lg:text-base">Resuelve tus dudas</p>
        <SectionTitle className="max-w-4xl">{title}</SectionTitle>
        {description && <p className="max-w-3xl text-base text-balance text-secondary lg:text-lg">{description}</p>}
      </div>
      <Reveal className="min-w-0 border-t border-line lg:w-7/12">
        {items.map(({ question, answer }, index) => (
          <div key={question} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${uid}-q${index}`}
                aria-expanded={open === index}
                aria-controls={`${uid}-a${index}`}
                onClick={() => setOpen(open === index ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left text-base font-medium outline-none transition-colors duration-300 hover:text-brand focus-visible:text-brand lg:text-lg"
              >
                {question}
                <HiPlus aria-hidden="true" className={cn('size-5 shrink-0 text-brand transition-transform duration-300 lg:size-5.5', open === index && 'rotate-45')} />
              </button>
            </h3>
            <div
              id={`${uid}-a${index}`}
              role="region"
              aria-labelledby={`${uid}-q${index}`}
              inert={open !== index}
              className={cn('grid transition-[grid-template-rows,opacity] duration-300 ease-in-out', open === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0')}
            >
              <div className="overflow-hidden">
                <p className="max-w-4xl pb-6 text-sm text-secondary lg:text-base">{answer}</p>
              </div>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
};
