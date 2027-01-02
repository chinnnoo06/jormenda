import { type FocusEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import { animate, useInView, useMotionValue, useReducedMotion } from 'framer-motion';
import { useSnapSlider } from '@/hooks/landing/useSnapSlider';
import { STEP_SECONDS } from '@/utils/motion/connect';

type TUseStepCarouselParams = { count: number };

type THold = { hover: boolean; focus: boolean; touch: boolean };

// Pasos con fotos que avanzan solos; `progress` (0→1) marca el tiempo del paso. Se pausa con el cursor sobre el texto,
// con el foco del teclado en los controles o con el dedo en la foto, y al soltar sigue desde donde iba.
export const useStepCarousel = ({ count }: TUseStepCarouselParams) => {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState<THold>({ hover: false, focus: false, touch: false });
  const { ref: track, go, onScroll } = useSnapSlider({ active, setActive });
  const inView = useInView(section, { amount: 0.3, once: true });
  const still = useReducedMotion();
  const progress = useMotionValue(0);
  const goRef = useRef(go);
  const lastActive = useRef(active);
  const paused = hold.hover || hold.focus || hold.touch;

  useEffect(() => {
    goRef.current = go;
  });

  useEffect(() => {
    if (lastActive.current !== active) {
      lastActive.current = active;
      progress.set(0);
    }
    if (!inView || still || paused) return;
    const run = animate(progress, 1, {
      duration: STEP_SECONDS * (1 - progress.get()),
      ease: 'linear',
      onComplete: () => goRef.current((active + 1) % count),
    });
    return () => run.stop();
  }, [active, inView, still, paused, progress, count]);

  const setHoldKey = (key: keyof THold, value: boolean) => setHold((h) => (h[key] === value ? h : { ...h, [key]: value }));
  const move = (delta: number) => go((active + delta + count) % count);

  const pause = {
    hover: {
      onPointerEnter: (e: PointerEvent) => e.pointerType === 'mouse' && setHoldKey('hover', true),
      onPointerLeave: (e: PointerEvent) => e.pointerType === 'mouse' && setHoldKey('hover', false),
    },
    focus: {
      onFocus: (e: FocusEvent) => e.target.matches(':focus-visible') && setHoldKey('focus', true),
      onBlur: (e: FocusEvent) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setHoldKey('focus', false),
    },
    touch: {
      onPointerDown: (e: PointerEvent) => e.pointerType !== 'mouse' && setHoldKey('touch', true),
      onPointerUp: () => setHoldKey('touch', false),
      onPointerCancel: () => setHoldKey('touch', false),
    },
  };

  return { section, track, active, progress, pause, actions: { go, move, onScroll } };
};
