import { useEffect, useRef } from 'react';

// Pone el alto del elemento en `--h` (y lo actualiza si cambia): un `sticky` lo usa en su `top` para quedar centrado en la
// pantalla sin tener que medir lo mismo que ella, así no suma espacio vacío a su alrededor.
export const useStickyHeight = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => element.style.setProperty('--h', `${entry.borderBoxSize[0].blockSize}px`));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
};
