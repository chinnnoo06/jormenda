import { Route } from 'react-router';
import { LandingLayout } from '@/layouts/LandingLayout';

// Rutas públicas de la landing. AppRouter solo las monta; las páginas nuevas de la landing se agregan aquí.
export const landingRoutes = (
  <Route element={<LandingLayout />}>
    <Route path="/" lazy={() => import('@/pages/landing/HomePage').then((m) => ({ Component: m.HomePage }))} />
    <Route path="terminos" lazy={() => import('@/pages/landing/TermsPage').then((m) => ({ Component: m.TermsPage }))} />
    <Route path="aviso-de-privacidad" lazy={() => import('@/pages/landing/PrivacyNoticePage').then((m) => ({ Component: m.PrivacyNoticePage }))} />
  </Route>
);
