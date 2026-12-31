import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { useLockBodyScroll } from '@/hooks/ui/useLockBodyScroll';
import type { TMegaKey } from '@/types/landing/navigation';

// Al salir del renglón, el menú grande espera un momento antes de cerrarse: así no se cierra al pasar al panel.
const MEGA_CLOSE_DELAY_MS = 220;

// Lógica del header de la landing: si la página ya bajó, el menú grande abierto (escritorio) y el menú del celular.
export const useHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<TMegaKey | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Al cambiar de página se cierran los dos menús.
  const { pathname } = useLocation();
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMega(null);
    setMenuVisible(false);
  }

  useEffect(() => {
    const desktop = matchMedia('(min-width: 1024px)');
    const onScroll = () => setScrolled(window.scrollY > 8);
    const closeAll = () => {
      setMega(null);
      setMenuVisible(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', closeAll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', closeAll);
      clearTimeout(closeTimer.current);
    };
  }, []);

  useLockBodyScroll(menuVisible);

  const openMega = useCallback((key: TMegaKey) => {
    clearTimeout(closeTimer.current);
    setMega(key);
  }, []);
  const closeMega = useCallback(() => {
    clearTimeout(closeTimer.current);
    setMega(null);
  }, []);
  const keepMega = useCallback(() => clearTimeout(closeTimer.current), []);
  const leaveMega = useCallback(() => {
    closeTimer.current = setTimeout(() => setMega(null), MEGA_CLOSE_DELAY_MS);
  }, []);
  const toggleMenu = useCallback(() => setMenuVisible((visible) => !visible), []);
  const closeMenu = useCallback(() => setMenuVisible(false), []);

  return {
    scrolled,
    mega,
    menuVisible,
    actions: { openMega, closeMega, keepMega, leaveMega, toggleMenu, closeMenu },
  };
};
