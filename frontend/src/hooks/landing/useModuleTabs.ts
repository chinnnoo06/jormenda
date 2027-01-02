import { type KeyboardEvent, useEffect, useRef, useState } from 'react';

// Pestañas con un marco que se desliza a la elegida. Con las flechas del teclado se cambia de pestaña, y la elegida se
// centra en la barra cuando no cabe completa (celular).
type TUseModuleTabsParams = { count: number };

export const useModuleTabs = ({ count }: TUseModuleTabsParams) => {
  const [active, setActive] = useState(0);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const measure = () => {
      const el = tabs.current[active];
      if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth });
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
      bar.current.scrollTo({ left: el.offsetLeft - (bar.current.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + count) % count;
    select(next);
    tabs.current[next]?.focus();
  };

  return { active, pill, bar, tabs, actions: { select, onKeyDown } };
};
