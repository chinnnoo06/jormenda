import { type CSSProperties, type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArtFit } from '@/components/landing/art/ArtFit';
import { ArrowIcon } from '@/components/landing/ui/ArrowIcon';
import { Dots } from '@/components/landing/ui/Dots';
import { Photo } from '@/components/landing/ui/Photo';
import { SwipeHint } from '@/components/landing/ui/SwipeHint';
import type { TModuleTab } from '@/types/landing/modules';
import { cn } from '@/utils/cn';
import { CAROUSEL_EASE } from '@/utils/motion/carousel';

const TONES = ['bg-landing-badge', 'bg-landing-ink', 'bg-landing-sun'];

export function ModuleCarousel({ tab }: { tab: TModuleTab }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useRef(0);
  const drag = useRef<{ startX: number; from: number; lastX: number; t: number; v: number; moved: boolean } | null>(null);
  const [index, setIndex] = useState(0);
  const [limits, setLimits] = useState({ start: true, end: false, fits: false });

  const targets = useCallback(() => {
    if (!track.current || !viewport.current) return [0];
    const cards = [...track.current.children] as HTMLElement[];
    const max = Math.max(0, track.current.offsetWidth - viewport.current.clientWidth);
    // La primera tarjeta lleva el margen de página dentro (escritorio) o en la pista (móvil).
    const edge = parseFloat(getComputedStyle(cards[0]).paddingLeft) || cards[0].offsetLeft;
    return cards.map((c, i) => (i === 0 ? 0 : Math.min(max, c.offsetLeft - edge)));
  }, []);

  const moveTo = useCallback((next: number, animate: boolean) => {
    const el = track.current;
    if (!el) return;
    const ms = Math.min(450, Math.max(180, Math.abs(next - x.current) * 0.9));
    el.style.transition = animate ? `transform ${ms}ms ${CAROUSEL_EASE}` : 'none';
    el.style.transform = `translate3d(${-next}px,0,0)`;
    x.current = next;
  }, []);

  const settle = useCallback(
    (i: number, animate = true) => {
      const all = targets();
      const max = all[all.length - 1];
      const next = Math.max(0, Math.min(all.length - 1, i));
      moveTo(all[next], animate);
      setIndex(next);
      setLimits({ start: all[next] <= 1, end: all[next] >= max - 1, fits: max <= 1 });
    },
    [moveTo, targets],
  );

  useEffect(() => {
    if (!viewport.current) return;
    const observer = new ResizeObserver(() => settle(index, false));
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, [index, settle]);

  // Entrada escalonada al llegar a la vista.
  useEffect(() => {
    const el = track.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = [...el.children] as HTMLElement[];
    cards.forEach((c) => (c.dataset.entra = 'armado'));
    const margin = matchMedia('(max-width: 767px)').matches ? '-8%' : '-18%';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        cards.forEach((c) => (c.dataset.entra = 'dentro'));
        observer.disconnect();
      },
      { rootMargin: `0px 0px ${margin} 0px` },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const step = (dir: 1 | -1) => {
    const all = targets();
    const next =
      dir === 1
        ? all.findIndex((t) => t > x.current + 1)
        : all.findLastIndex((t) => t < x.current - 1);
    settle(next !== -1 ? next : dir === 1 ? all.length - 1 : 0);
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { startX: e.clientX, from: x.current, lastX: e.clientX, t: e.timeStamp, v: 0, moved: false };
  };
  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 8) {
      d.moved = true;
      viewport.current?.setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    d.v = (e.clientX - d.lastX) / Math.max(1, e.timeStamp - d.t);
    d.lastX = e.clientX;
    d.t = e.timeStamp;
    const all = targets();
    moveTo(Math.max(0, Math.min(all[all.length - 1], d.from - dx)), false);
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    if (Math.abs(d.v) > 0.35) return step(d.v < 0 ? 1 : -1);
    const all = targets();
    settle(all.reduce((best, t, i) => (Math.abs(t - x.current) < Math.abs(all[best] - x.current) ? i : best), 0));
  };

  const arrow =
    'flex size-48 items-center justify-center rounded-full bg-white transition-colors duration-300 enabled:landing-hover:bg-landing-ink enabled:landing-hover:text-white disabled:cursor-default disabled:opacity-50';

  return (
    <section id={`modulos-${tab.id}`} aria-label={tab.label}>
      <h2 className="sr-only">{tab.heading}</h2>
      <div
        ref={viewport}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="w-full cursor-grab touch-pan-y overflow-hidden select-none [--edge:calc(1.5*var(--landing-rem))] active:cursor-grabbing md:[--edge:max(calc(8*var(--landing-rem)),calc((100vw-1580px)/2))]"
      >
        <div ref={track} className="flex w-max gap-16 max-md:px-(--edge) md:gap-40">
          {tab.cards.map((card, i) => (
            <article
              key={card.title}
              style={{ '--entra-retardo': `${i * 90}ms`, '--ratio': card.ratio.join('/') } as CSSProperties}
              className="landing-entra flex w-320 shrink-0 flex-col gap-30 md:w-min md:first:pl-(--edge) md:last:mr-(--edge)"
            >
              <div className={cn('relative h-360 overflow-hidden rounded-landing-card-sm md:aspect-(--ratio) md:h-440 md:rounded-landing-card', TONES[i % TONES.length])}>
                {card.photo ? (
                  <Photo name={card.photo} alt={card.alt} sizes="(max-width: 767px) calc(32*var(--landing-rem)), 50vw" />
                ) : (
                  <ArtFit name={card.art!} />
                )}
              </div>
              <div className="max-w-430 tracking-normal text-[calc(1.4*var(--landing-rem))]/[1.35] font-medium text-landing-mute-strong md:pt-2 md:-mb-2 md:text-[calc(1.6*var(--landing-rem))]/[1.5]">
                <h3 className="mr-[0.25em] inline font-semibold text-black">{card.title}</h3>{' '}
                <p className="inline">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="landing-shell">
        <div className="mt-24 flex items-center gap-20 md:hidden">
          <Dots count={tab.cards.length} active={index} onSelect={settle} label="Seleccionar módulo destacado" />
          <SwipeHint />
        </div>
        {!limits.fits && (
          <div className="mt-40 flex gap-10 max-md:hidden">
            <button type="button" data-carousel-prev disabled={limits.start} onClick={() => step(-1)} aria-label="Desplazar carrusel hacia la izquierda" className={arrow}>
              <ArrowIcon name="flecha-larga" className="h-12 w-17 rotate-180" />
            </button>
            <button type="button" data-carousel-next disabled={limits.end} onClick={() => step(1)} aria-label="Desplazar carrusel hacia la derecha" className={arrow}>
              <ArrowIcon name="flecha-larga" className="h-12 w-17" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
