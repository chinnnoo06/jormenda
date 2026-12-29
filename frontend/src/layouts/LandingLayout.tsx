import { Outlet, ScrollRestoration } from 'react-router';
import { Footer } from '@/components/landing/layout/Footer';
import { Header } from '@/components/landing/layout/Header';
import { VideoWidget } from '@/components/landing/layout/VideoWidget';

// Páginas públicas (landing). `landing-root` aísla sus estilos: siempre clara y con su propia escala.
export const LandingLayout = () => (
  <div className="landing-root">
    <a href="#contenido" className="sr-only z-50 rounded-full bg-landing-ink px-16 py-10 text-white focus:not-sr-only focus:fixed focus:top-12 focus:left-12">
      Saltar al contenido
    </a>
    <Header />
    <main id="contenido" className="flow-root"><Outlet /></main>
    <Footer />
    <VideoWidget />
    <ScrollRestoration />
  </div>
);
