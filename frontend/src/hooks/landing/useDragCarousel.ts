import { type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { CAROUSEL_DRAG_THRESHOLD, CAROUSEL_EASE, CAROUSEL_FLICK_SPEED, CAROUSEL_SLIDE_MS } from '@/utils/motion/carousel';

type TDrag = { startX: number; from: number; lastX: number; t: number; v: number; moved: boolean };

// Carrusel que se arrastra con el dedo o el mouse y se acomoda en una tarjeta. Mueve la pista con `transform` (no con
// scroll), así el arrastre en el celular no pelea con el scroll vertical de la página.
export const useDragCarousel = () => {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useRef(0);
  const drag = useRef<TDrag | null>(null);
  const [index, setIndex] = useState(0);
  const [limits, setLimits] = useState({ start: true, end: false, fits: false });

  // Dónde se detiene cada tarjeta. El padding de la pista es el margen de página, así cada una se alinea a él.
  const targets = useCallback(() => {
    if (!track.current || !viewport.current) return [0];
    const cards = [...track.current.children] as HTMLElement[];
    const max = Math.max(0, track.current.offsetWidth - viewport.current.clientWidth);
    const edge = cards[0].offsetLeft;
    return cards.map((c) => Math.min(max, c.offsetLeft - edge));
  }, []);

  const moveTo = useCallback((next: number, animate: boolean) => {
    const el = track.current;
    if (!el) return;
    const ms = Math.min(CAROUSEL_SLIDE_MS.max, Math.max(CAROUSEL_SLIDE_MS.min, Math.abs(next - x.current) * CAROUSEL_SLIDE_MS.perPx));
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

  const step = (dir: 1 | -1) => {
    const all = targets();
    const next = dir === 1 ? all.findIndex((t) => t > x.current + 1) : all.findLastIndex((t) => t < x.current - 1);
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
    if (!d.moved && Math.abs(dx) > CAROUSEL_DRAG_THRESHOLD) {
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
    if (Math.abs(d.v) > CAROUSEL_FLICK_SPEED) return step(d.v < 0 ? 1 : -1);
    const all = targets();
    settle(all.reduce((best, t, i) => (Math.abs(t - x.current) < Math.abs(all[best] - x.current) ? i : best), 0));
  };

  return {
    viewport,
    track,
    index,
    limits,
    dragHandlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp },
    actions: { settle, step },
  };
};
