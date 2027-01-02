import { useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import { Outlet, ScrollRestoration, type Location } from 'react-router';
import { Footer } from '@/components/landing/ui/layout/footer/Footer';
import { Header } from '@/components/landing/ui/layout/header/Header';
import { VideoWidget } from '@/components/landing/ui/layout/video-widget/VideoWidget';
import { useInitialAnchor } from '@/hooks/landing/useInitialAnchor';
import { useLandingDocument } from '@/hooks/landing/useLandingDocument';
import { cn } from '@/utils/cn';

// La primera entrada de cada carga siempre tiene la llave «default»: sin la ruta, abrir otra dirección en la misma pestaña
// restauraba la posición de la página anterior (se abría hasta abajo). Al recargar, la misma ruta regresa a donde estaba.
const getScrollKey = (location: Location) => (location.key === 'default' ? `default:${location.pathname}` : location.key);

// Páginas públicas, siempre en claro. El foco con teclado va en el rojo de la marca (con `:where`, sin peso, para que
// gane el de cada componente). Con movimiento reducido, sin animaciones: las de CSS aquí y las de framer-motion con
// `MotionConfig`.
export const LandingLayout = () => {
  useInitialAnchor();
  const rootRef = useRef<HTMLDivElement>(null);
  useLandingDocument({ rootRef });

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        className={cn(
          'bg-page text-main scheme-light',
          '[:where(&)_:where(:focus-visible)]:outline-2 [:where(&)_:where(:focus-visible)]:outline-offset-2 [:where(&)_:where(:focus-visible)]:outline-brand',
          'motion-reduce:[&_*,&_*::before,&_*::after]:animate-none! motion-reduce:[&_*,&_*::before,&_*::after]:duration-[0.01ms]! motion-reduce:[&_*,&_*::before,&_*::after]:delay-0!',
        )}
      >
        <a
          href="#content"
          className="fixed top-0 left-4 z-50 -translate-y-52 rounded-3xl bg-brand px-4 py-2 text-sm font-medium whitespace-nowrap text-on-brand outline-none transition-transform duration-300 focus:translate-y-4 lg:text-base"
        >
          Ir al contenido
        </a>
        <Header />
        <main id="content" className="pt-22">
          <Outlet />
        </main>
        <Footer />
        <VideoWidget />
        <ScrollRestoration getKey={getScrollKey} />
      </div>
    </MotionConfig>
  );
};
