import { type CSSProperties, type ReactNode, useState } from 'react';
import { Notice } from '@/components/landing/illustrations/Notice';
import { Dots } from '@/components/landing/ui/Dots';
import { Photo } from '@/components/landing/ui/Photo';
import { Reveal } from '@/components/landing/ui/Reveal';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { SectionHeader } from '@/components/landing/ui/SectionHeader';
import { SideDecorations } from '@/components/landing/ui/SideDecorations';
import { SwipeHint } from '@/components/landing/ui/SwipeHint';
import { useSnapSlider } from '@/hooks/landing/useSnapSlider';
import type { TTabbedItem } from '@/types/landing/sections';
import { cn } from '@/utils/cn';
import { NOTICE_PARALLAX } from '@/utils/motion/tabbedPhotos';

type TTabbedPhotosProps = {
  id: string;
  title: string;
  text?: ReactNode;
  items: TTabbedItem[];
  label: string;
};

// Una lista con su foto cada una y un aviso flotando encima. En escritorio se elige en la lista de la izquierda; en el
// celular, deslizando las fotos. `label` nombra los puntos del slider para los lectores de pantalla.
export const TabbedPhotos = ({ id, title, text, items, label }: TTabbedPhotosProps) => {
  const [active, setActive] = useState(0);
  const { ref: track, go: goTo, onScroll } = useSnapSlider({ active, setActive });
  const current = items[active];

  return (
    <section id={id} className="relative mt-24 flex flex-col gap-8 lg:mt-32">
      <SectionHeader layout="center" title={title} text={text} className="w-full max-w-[1600px] px-4 lg:px-8" />
      <div className="relative">
        <SideDecorations />
        <Reveal className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:flex-row lg:px-8">
          <div className="flex min-w-0 flex-col max-lg:hidden lg:w-4/12">
            {items.map((it, i) => (
              <div key={it.title} className={cn('flex flex-col border-l-2 py-2 pl-4 transition-colors duration-300', i === active ? 'border-brand' : 'border-line')}>
                <button
                  type="button"
                  id={`${id}-boton-${i}`}
                  aria-expanded={i === active}
                  aria-controls={`${id}-texto-${i}`}
                  onClick={() => setActive(i)}
                  className={cn(
                    'w-full text-left text-lg font-medium outline-none transition-colors duration-300',
                    i === active ? 'cursor-default text-brand' : 'cursor-pointer text-secondary hover:text-main focus-visible:text-main',
                  )}
                >
                  {it.title}
                </button>
                <div
                  id={`${id}-texto-${i}`}
                  role="region"
                  aria-labelledby={`${id}-boton-${i}`}
                  inert={i !== active}
                  className={cn('grid transition-all duration-300', i === active ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}
                >
                  <p className="overflow-hidden pt-2 text-base font-medium">{it.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex min-w-0 flex-col gap-4 lg:w-8/12">
            <div className="relative isolate">
              <div
                ref={track}
                onScroll={onScroll}
                className="scrollbar-none flex snap-x snap-mandatory overflow-x-auto rounded-3xl lg:relative lg:block lg:aspect-3/2 lg:snap-none lg:overflow-hidden"
              >
                {items.map((it, i) => (
                  <div
                    key={it.title}
                    className={cn(
                      'relative aspect-3/2 w-full shrink-0 snap-start overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto lg:transition-opacity lg:duration-300',
                      i === active ? 'lg:z-10' : 'lg:opacity-0',
                    )}
                  >
                    <Photo name={it.image} alt={it.alt} sizes="(max-width: 1023px) 100vw, 65vw" />
                  </div>
                ))}
              </div>
              <ScrollVar className="pointer-events-none absolute inset-0 z-20">
                <div
                  key={active}
                  aria-hidden="true"
                  style={{ '--parallax': NOTICE_PARALLAX } as CSSProperties}
                  className="absolute -top-6 left-3/4 -translate-x-1/2 text-xs lg:left-4/5 lg:translate-none lg:text-xl lg:transform-(--parallax)"
                >
                  <Notice text={current.notice} />
                </div>
              </ScrollVar>
            </div>
            <div className="flex flex-col gap-4 lg:hidden">
              <div aria-live="polite" className="flex flex-col gap-2">
                <h3 className="text-lg font-medium text-brand">{current.title}</h3>
                <p className="text-sm font-medium">{current.text}</p>
              </div>
              <div className="flex items-center gap-4">
                <Dots count={items.length} active={active} onSelect={goTo} label={label} />
                <SwipeHint />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
