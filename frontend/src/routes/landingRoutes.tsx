import { Route } from 'react-router';
import { LandingLayout } from '@/layouts/LandingLayout';

// Rutas públicas de la landing. AppRouter solo las monta; las páginas nuevas de la landing se agregan aquí.
export const landingRoutes = (
  <>
    <Route element={<LandingLayout />}>
      <Route path="/" lazy={() => import('@/pages/landing/HomePage').then((m) => ({ Component: m.HomePage }))} />
      <Route path="precios" lazy={() => import('@/pages/landing/PricingPage').then((m) => ({ Component: m.PricingPage }))} />
      <Route path="contacto" lazy={() => import('@/pages/landing/ContactPage').then((m) => ({ Component: m.ContactPage }))} />
      <Route path="empezar" lazy={() => import('@/pages/landing/StartTrialPage').then((m) => ({ Component: m.StartTrialPage }))} />
      <Route path="como-funciona" lazy={() => import('@/pages/landing/HowItWorksPage').then((m) => ({ Component: m.HowItWorksPage }))} />
      <Route path="sirve-como-prueba" lazy={() => import('@/pages/landing/ProofPage').then((m) => ({ Component: m.ProofPage }))} />
      <Route path="horas-extra" lazy={() => import('@/pages/landing/OvertimePage').then((m) => ({ Component: m.OvertimePage }))} />
      <Route path="trabajadores" lazy={() => import('@/pages/landing/WorkersPage').then((m) => ({ Component: m.WorkersPage }))} />
      <Route path="ley" lazy={() => import('@/pages/landing/LawPage').then((m) => ({ Component: m.LawPage }))} />
      <Route path="terminos" lazy={() => import('@/pages/landing/TermsPage').then((m) => ({ Component: m.TermsPage }))} />
      <Route path="aviso-de-privacidad" lazy={() => import('@/pages/landing/PrivacyNoticePage').then((m) => ({ Component: m.PrivacyNoticePage }))} />
    </Route>
    {/* Páginas de un solo paso: sin menú */}
    <Route element={<LandingLayout simple />}>
      <Route path="empezar/gracias" lazy={() => import('@/pages/landing/StartTrialSentPage').then((m) => ({ Component: m.StartTrialSentPage }))} />
    </Route>
  </>
);
