import { Outlet, ScrollRestoration } from 'react-router';
import { Footer } from '@/components/landing/layout/Footer';
import { Header } from '@/components/landing/layout/Header';
import { SimpleFooter } from '@/components/landing/layout/SimpleFooter';
import { SimpleHeader } from '@/components/landing/layout/SimpleHeader';
import { VideoWidget } from '@/components/landing/layout/VideoWidget';
import { useInitialAnchor } from '@/hooks/landing/useInitialAnchor';

// Páginas públicas (landing). `landing-root` aísla sus estilos: siempre clara y con su propia escala.
// `simple`: páginas de un solo paso, sin menú ni pie completos.
export const LandingLayout = ({ simple = false }: { simple?: boolean }) => {
  useInitialAnchor();
  return (
    <div className="landing-root">
      <a href="#contenido" className="sr-only z-50 rounded-full bg-landing-ink px-16 py-10 text-white focus:not-sr-only focus:fixed focus:top-12 focus:left-12">
        Saltar al contenido
      </a>
      {simple ? <SimpleHeader /> : <Header />}
      <main id="contenido" className="flow-root"><Outlet /></main>
      {simple ? <SimpleFooter /> : <Footer />}
      {!simple && <VideoWidget />}
      <ScrollRestoration />
    </div>
  );
};
