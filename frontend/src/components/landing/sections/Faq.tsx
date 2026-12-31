import { useId, useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import { Eyebrow } from '@/components/landing/ui/Eyebrow';
import { H2, LANDING_SHELL } from '@/components/landing/ui/styles';
import type { TFaqItem } from '@/types/landing/sections';
import { cn } from '@/utils/cn';

export function Faq({ id, title = 'Preguntas frecuentes', items }: { id?: string; title?: string; items: TFaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <section id={id} className={cn(LANDING_SHELL, 'mt-24 md:mt-50')}>
      <div className="mx-auto max-w-275">
        <Eyebrow className="md:mx-auto">Resuelve tus dudas</Eyebrow>
        <h2 className={cn(H2, 'mt-2.5 mb-8.5 md:mb-15 md:text-center')}>{title}</h2>
        {items.map(({ question: q, answer: a }, i) => (
          <div key={q} className="border-b border-line">
            <h3>
              <button type="button" id={`${uid}-q${i}`} aria-expanded={open === i} aria-controls={`${uid}-a${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-5.5 text-left text-[18px]/[1.3] font-semibold transition-colors hover:text-brand md:py-7 md:text-[22px]/[1.3]">
                {q}
                <LuPlus aria-hidden="true" className={cn('size-6 shrink-0 text-brand transition-transform duration-300', open === i && 'rotate-45')} />
              </button>
            </h3>
            <div id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`} inert={open !== i} className={cn('grid transition-[grid-template-rows,opacity] duration-500 ease-in-out', open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0')}>
              <div className="overflow-hidden"><p className="max-w-225 pb-7 text-[16px]/[1.5] text-secondary md:text-[19px]/[1.5]">{a}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
