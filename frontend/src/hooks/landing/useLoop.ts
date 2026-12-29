import { useEffect, useRef, useState } from 'react';

/**
 * Pasos en bucle mientras la pieza está a la vista. Con movimiento reducido se queda
 * en el último, que siempre es el estado completo.
 */
export function useLoop<T extends HTMLElement = HTMLDivElement>(steps: number, ms = 1100, hold = 2) {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(steps - 1);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let id: ReturnType<typeof setInterval> | undefined;
    let t = 0;
    const observer = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (!e.isIntersecting) return;
      id = setInterval(() => {
        t = (t + 1) % (steps + hold);
        setStep(Math.min(t, steps - 1));
      }, ms);
    });
    observer.observe(el);
    return () => {
      clearInterval(id);
      observer.disconnect();
    };
  }, [steps, ms, hold]);
  return { ref, step };
}
