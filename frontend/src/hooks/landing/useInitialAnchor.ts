import { useEffect } from 'react';

/**
 * Baja al ancla cuando la página se abre desde un enlace como `/ley#multa`. El navegador la busca antes de que React
 * pinte y no la encuentra; dentro del sitio ya lo resuelve `ScrollRestoration`. Al recargar se respeta la posición.
 */
export function useInitialAnchor() {
  useEffect(() => {
    const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || entry?.type !== 'navigate') return;
    let active = true;
    // Las fuentes cambian el alto de los textos: se espera a que carguen.
    void document.fonts.ready.then(() => {
      if (active) document.getElementById(id)?.scrollIntoView();
    });
    return () => {
      active = false;
    };
  }, []);
}
