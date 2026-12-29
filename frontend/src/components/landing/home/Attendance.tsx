import { useState } from 'react';
import { Notice } from '@/components/landing/art/Notice';
import { Dots } from '@/components/landing/ui/Dots';
import { Photo } from '@/components/landing/ui/Photo';
import { ScrollVar } from '@/components/landing/ui/ScrollVar';
import { SideDecorations } from '@/components/landing/ui/SideDecorations';
import { SwipeHint } from '@/components/landing/ui/SwipeHint';
import { useSnapSlider } from '@/hooks/landing/useSnapSlider';
import { cn } from '@/utils/cn';
import { ATTENDANCE } from '@/utils/data/landing/attendance';

const { items, title, description } = ATTENDANCE;

export function Attendance() {
  const [active, setActive] = useState(0);
  const { ref: track, go: goTo, onScroll } = useSnapSlider(active, setActive);
  return (
    <section id="asistencia" className="relative mt-96 md:mt-200">
      <div className="landing-shell landing-cols">
        <div className="col-span-4 md:col-span-5 md:col-start-5">
          <h2 className="mb-24 max-md:text-balance text-[calc(2.8*var(--landing-rem))]/[1.14] font-semibold tracking-[-0.02em] md:text-[calc(5.2*var(--landing-rem))]/[1.08]">
            {title}
          </h2>
          <p className="text-[calc(2*var(--landing-rem))]/[1.33] font-medium text-landing-mute md:text-[calc(2.4*var(--landing-rem))]/[1.33]">
            {description[0]}
            <strong className="font-medium text-landing-ink">{description[1]}</strong>
            {description[2]}
          </p>
        </div>
      </div>
      <div className="relative mt-80 md:mt-100">
        <SideDecorations />
        <div className="landing-shell landing-cols">
          <div className="col-span-3 col-start-2 flex w-4/5 flex-col gap-20 max-md:hidden">
            {items.map((it, i) => (
              <div key={it.title}>
                <button
                  type="button"
                  id={`accordion-trigger-${i}`}
                  data-acc-trigger={i}
                  aria-expanded={i === active}
                  aria-controls={`accordion-content-${i}`}
                  onClick={() => setActive(i)}
                  className={cn(
                    'mb-12 block w-full text-left text-[calc(2*var(--landing-rem))]/[1.2] transition-colors duration-200',
                    i === active ? 'cursor-default font-semibold text-landing-brand' : 'text-landing-mute landing-hover:text-landing-ink',
                  )}
                >
                  {it.title}
                </button>
                <div
                  id={`accordion-content-${i}`}
                  role="region"
                  aria-labelledby={`accordion-trigger-${i}`}
                  inert={i !== active}
                  className={cn(
                    'grid ease-in-out',
                    i === active
                      ? 'grid-rows-[1fr] opacity-100 [transition:grid-template-rows_.5s,opacity_.8s]'
                      : 'grid-rows-[0fr] opacity-0 [transition:grid-template-rows_.6s,opacity_.4s]',
                  )}
                >
                  <div className="overflow-hidden pb-12">
                    <p className="text-[calc(2*var(--landing-rem))]/[1.2] font-medium">{it.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="relative col-span-4 max-md:-mx-15 md:col-span-8 md:col-start-5 md:-mr-80">
            <div
              ref={track}
              onScroll={onScroll}
              className="landing-no-scrollbar max-md:flex max-md:snap-x max-md:snap-mandatory max-md:overflow-x-scroll md:relative md:pb-[65.8929%]"
            >
              {items.map((it, i) => (
                <div
                  key={it.title}
                  className={cn(
                    'relative size-full overflow-hidden max-md:aspect-[1.51762] max-md:h-auto max-md:w-screen max-md:shrink-0 max-md:snap-start md:absolute md:inset-0 md:transition-opacity md:duration-600',
                    i === active ? 'md:z-1 md:animate-landing-reveal' : 'md:opacity-0',
                  )}
                >
                  <Photo name={it.image} alt={it.alt} sizes="(max-width: 767px) 100vw, 65vw" />
                </div>
              ))}
            </div>
            <ScrollVar className="pointer-events-none absolute inset-0 z-2">
                <div
                  key={active}
                  aria-hidden="true"
                  className="absolute top-[-6%] left-3/4 text-[calc(1.1*var(--landing-rem))] [transform:translate(-50%,0)] md:left-4/5 md:text-[calc(2.1*var(--landing-rem))] md:[transform:translate(-50%,calc(60px-130px*var(--p,0)))]"
                >
                  <Notice text={items[active].notice} />
                </div>
            </ScrollVar>
          </div>
          <div className="col-span-4 mt-20 flex h-200 flex-col md:hidden">
            <div className="mb-24 flex items-center gap-20">
              <Dots count={items.length} active={active} onSelect={goTo} label="Seleccionar elemento" />
              <SwipeHint />
            </div>
            <div aria-live="polite" className="order-first">
              <h3 className="mb-12 text-[calc(2*var(--landing-rem))]/[1.3] font-medium text-landing-brand">{items[active].title}</h3>
              <p className="mb-24 max-w-270 text-[calc(1.6*var(--landing-rem))]/[1.5] font-medium">{items[active].text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
