import { useEffect, type RefObject } from 'react';

// Mientras se ve la landing, <html> lleva su fondo (se ve al estirar la página) y el espacio del header fijo al bajar
// a un ancla. El fondo se copia ya resuelto de la raíz de la landing (siempre en claro): `var(--color-page)` en
// <html> tomaría el del tema elegido. Al salir se regresa lo que tenía.
type TUseLandingDocumentParams = { rootRef: RefObject<HTMLElement | null> };

export const useLandingDocument = ({ rootRef }: TUseLandingDocumentParams) => {
  useEffect(() => {
    const { style } = document.documentElement;
    const previous = { background: style.background, scrollPaddingTop: style.scrollPaddingTop };
    if (rootRef.current) style.background = getComputedStyle(rootRef.current).backgroundColor;
    style.scrollPaddingTop = '96px';
    return () => {
      style.background = previous.background;
      style.scrollPaddingTop = previous.scrollPaddingTop;
    };
  }, [rootRef]);
};
