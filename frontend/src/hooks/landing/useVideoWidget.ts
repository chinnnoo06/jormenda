import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';

// Sale donde se conoce el producto: inicio, producto, giros, tamaños y precios.
const SHOWN = /^\/(como-funciona|sirve-como-prueba|horas-extra|trabajadores|precios|giros(\/.+)?|empresas(\/.+)?)?$/;

// Lógica del video flotante: en qué páginas sale, si se reduce a un botón (al bajar en el celular o con «Reducir»), si se aparta y si el
// panel está abierto.
export const useVideoWidget = () => {
  const [minimized, setMinimized] = useState(false);
  const [scrolledOnPhone, setScrolledOnPhone] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [open, setOpen] = useState(false);
  const previewRef = useRef<HTMLVideoElement>(null);

  // Al cambiar de página se cierra el panel.
  const { pathname } = useLocation();
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const phone = matchMedia('(max-width: 1023px)');
    const onScroll = () => {
      // Debajo de lg se reduce a un botón al bajar, para no tapar la lectura.
      setScrolledOnPhone(phone.matches && window.scrollY > 300);
      // Se aparta al llegar al pie y mientras el cierre de la página (`CtaBreaker`, con la prueba) está en pantalla.
      const trial = document.getElementById('empieza')?.getBoundingClientRect();
      const onTrial = !!trial && trial.top < window.innerHeight * 0.6 && trial.bottom > window.innerHeight * 0.4;
      const nearBottom = window.scrollY > 400 && window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 260;
      setAtEnd(onTrial || nearBottom);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const hidden = !SHOWN.test(pathname);
  const compact = minimized || scrolledOnPhone;

  // La vista previa solo corre mientras se ve.
  useEffect(() => {
    const video = previewRef.current;
    if (!video) return;
    if (open || atEnd || matchMedia('(prefers-reduced-motion: reduce)').matches) video.pause();
    else video.play().catch(() => {});
  }, [open, atEnd, compact, hidden]);

  const openPanel = useCallback(() => setOpen(true), []);
  const closePanel = useCallback(() => setOpen(false), []);
  const minimize = useCallback(() => setMinimized(true), []);

  return { hidden, compact, atEnd, open, previewRef, actions: { openPanel, closePanel, minimize } };
};
