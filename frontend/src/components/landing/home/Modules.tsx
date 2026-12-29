import { type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { ModuleCarousel } from '@/components/landing/home/ModuleCarousel';
import { cn } from '@/utils/cn';
import { MODULE_TABS } from '@/utils/data/landing/modules';

export function Modules() {
  const [active, setActive] = useState(0);
  const [pill, setPill] = useState({ x: 0, w: 0, h: 0 });
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const measure = () => {
      const el = tabs.current[active];
      if (!el) return;
      const bleed = parseFloat(getComputedStyle(el).getPropertyValue('--bleed')) *
        parseFloat(getComputedStyle(el).getPropertyValue('--landing-rem'));
      setPill({ x: el.offsetLeft - bleed, w: el.offsetWidth + bleed * 2, h: el.offsetHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (bar.current) observer.observe(bar.current);
    document.fonts.ready.then(measure);
    return () => observer.disconnect();
  }, [active]);

  const select = (i: number) => {
    setActive(i);
    const el = tabs.current[i];
    if (el && bar.current)
      bar.current.scrollTo({
        left: el.offsetLeft - (bar.current.clientWidth - el.offsetWidth) / 2,
        behavior: 'smooth',
      });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + MODULE_TABS.length) % MODULE_TABS.length;
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div
        ref={bar}
        id="modulos-tabs"
        role="tablist"
        aria-label="Categorías de funcionalidades"
        onKeyDown={onKeyDown}
        className="relative mx-auto mt-50 landing-no-scrollbar flex max-w-1580 gap-36 overflow-x-auto px-24 [--bleed:1.6] md:gap-48 md:overflow-visible md:px-20 md:[--bleed:2]"
      >
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute top-0 left-0 rounded-[calc(5*var(--landing-rem))] border-[0.5px] border-landing-ink transition-[transform,width] duration-550 ease-landing-tab',
            !pill.w && 'opacity-0',
          )}
          style={{ width: pill.w, height: pill.h, transform: `translateX(${pill.x}px)` }}
        />
        {MODULE_TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            data-hm-tab={t.id}
            aria-selected={i === active}
            aria-controls={`panel-${t.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            className={cn(
              'z-1 flex shrink-0 items-center gap-8 py-8 text-[calc(1.6*var(--landing-rem))]/[1.45] whitespace-nowrap transition-colors duration-250 landing-hover:font-semibold landing-hover:text-landing-ink',
              i === active ? 'font-semibold text-landing-ink' : 'text-landing-tab',
            )}
          >
            <span data-label={t.label} className="grid justify-items-center after:invisible after:col-start-1 after:row-start-1 after:font-semibold after:content-[attr(data-label)/'']">
              <span className="col-start-1 row-start-1">{t.label}</span>
              {/* Reserva el ancho en negrita para que la barra no salte. */}
            </span>
            {t.badge && (
              <span className="rounded-[calc(0.8*var(--landing-rem))] bg-landing-badge px-6 py-5 text-[calc(1.1*var(--landing-rem))]/none font-bold text-landing-badge-ink">
                {t.badge}
              </span>
            )}
          </button>
        ))}
      </div>
      <div id="modulos-wrap" className="mt-60 md:mt-70">
        {MODULE_TABS.map((t, i) => (
          <div
            key={t.id}
            role="tabpanel"
            id={`panel-${t.id}`}
            aria-labelledby={`tab-${t.id}`}
            hidden={i !== active}
            className={cn(i === active && 'animate-landing-overlay')}
          >
            <ModuleCarousel tab={t} />
          </div>
        ))}
      </div>
    </>
  );
}
