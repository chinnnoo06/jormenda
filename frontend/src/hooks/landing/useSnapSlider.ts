import { type UIEvent, useRef } from 'react';

type TUseSnapSliderParams = { active: number; setActive: (i: number) => void };

// Sincroniza un slider móvil con scroll-snap y el índice activo.
export const useSnapSlider = ({ active, setActive }: TUseSnapSliderParams) => {
  const ref = useRef<HTMLDivElement>(null);
  const go = (i: number) => {
    setActive(i);
    const el = ref.current;
    // En escritorio la pista no tiene caja (display: contents).
    if (el?.offsetWidth) el.scrollTo({ left: i * el.offsetWidth, behavior: 'smooth' });
  };
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const at = el.scrollLeft / el.offsetWidth;
    const i = Math.round(at);
    // Solo al asentarse: durante el scroll programado no se pisa el destino.
    if (Math.abs(at - i) < 0.02 && i !== active) setActive(i);
  };
  return { ref, go, onScroll };
};
