import { useId, useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import { Eyebrow } from '@/components/landing/ui/Eyebrow';
import { H2 } from '@/components/landing/ui/styles';
import type { TFaqItem } from '@/types/landing/sections';
import { cn } from '@/utils/cn';

export function Faq({ id, title = 'Preguntas frecuentes', items }: { id?: string; title?: string; items: TFaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <section id={id} className="landing-shell mt-96 md:mt-200">
      <div className="mx-auto max-w-1100">
        <Eyebrow className="md:mx-auto">Resuelve tus dudas</Eyebrow>
        <h2 className={cn(H2, 'mt-10 mb-34 md:mb-60 md:text-center')}>{title}</h2>
        {items.map(({ question: q, answer: a }, i) => (
          <div key={q} className="border-b border-landing-line">
            <h3>
              <button type="button" id={`${uid}-q${i}`} aria-expanded={open === i} aria-controls={`${uid}-a${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-24 py-22 text-left text-[calc(1.8*var(--landing-rem))]/[1.3] font-semibold transition-colors landing-hover:text-landing-brand md:py-28 md:text-[calc(2.2*var(--landing-rem))]/[1.3]">
                {q}
                <LuPlus aria-hidden="true" className={cn('size-24 shrink-0 text-landing-brand transition-transform duration-300', open === i && 'rotate-45')} />
              </button>
            </h3>
            <div id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`} inert={open !== i} className={cn('grid transition-[grid-template-rows,opacity] duration-500 ease-in-out', open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0')}>
              <div className="overflow-hidden"><p className="max-w-900 pb-28 text-[calc(1.6*var(--landing-rem))]/[1.5] text-landing-mute-strong md:text-[calc(1.9*var(--landing-rem))]/[1.5]">{a}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
