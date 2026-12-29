import { Route } from 'react-router';
import { LandingLayout } from '@/layouts/LandingLayout';

// Deben coincidir con las claves de SECTOR_PAGES y SIZE_PAGES. Van aquí para no cargar esos textos al abrir el sitio.
const SECTORS = ['restaurantes', 'comercio', 'construccion', 'oficinas'];
const SIZES = ['hasta-10', '11-a-50', '51-a-250', 'mas-de-250'];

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
      <Route path="transporte" lazy={() => import('@/pages/landing/TransportPage').then((m) => ({ Component: m.TransportPage }))} />
      <Route path="giros" lazy={() => import('@/pages/landing/SectorsPage').then((m) => ({ Component: m.SectorsPage }))} />
      <Route path="nosotros" lazy={() => import('@/pages/landing/AboutPage').then((m) => ({ Component: m.AboutPage }))} />
      <Route path="preguntas" lazy={() => import('@/pages/landing/QuestionsPage').then((m) => ({ Component: m.QuestionsPage }))} />
      {SECTORS.map((slug) => (
        <Route key={slug} path={`giros/${slug}`} lazy={() => import('@/pages/landing/SectorPage').then((m) => ({ element: <m.SectorPage key={slug} slug={slug} /> }))} />
      ))}
      {SIZES.map((slug) => (
        <Route key={slug} path={`empresas/${slug}`} lazy={() => import('@/pages/landing/CompanySizePage').then((m) => ({ element: <m.CompanySizePage key={slug} slug={slug} /> }))} />
      ))}
      <Route path="recursos" lazy={() => import('@/pages/landing/ResourcesPage').then((m) => ({ Component: m.ResourcesPage }))} />
      <Route path="recursos/guia-stps" lazy={() => import('@/pages/landing/StpsGuidePage').then((m) => ({ Component: m.StpsGuidePage }))} />
      <Route path="recursos/calendario-laboral-2027" lazy={() => import('@/pages/landing/HolidayCalendarPage').then((m) => ({ Component: m.HolidayCalendarPage }))} />
      <Route path="recursos/calculadora-horas-extra" lazy={() => import('@/pages/landing/OvertimeCalculatorPage').then((m) => ({ Component: m.OvertimeCalculatorPage }))} />
      <Route path="recursos/acuerdo-de-registro" lazy={() => import('@/pages/landing/AgreementPage').then((m) => ({ Component: m.AgreementPage }))} />
      <Route path="recursos/formato-de-registro" lazy={() => import('@/pages/landing/RecordFormatPage').then((m) => ({ Component: m.RecordFormatPage }))} />
      <Route path="recursos/lista-de-preparacion" lazy={() => import('@/pages/landing/ChecklistPage').then((m) => ({ Component: m.ChecklistPage }))} />
      <Route path="terminos" lazy={() => import('@/pages/landing/TermsPage').then((m) => ({ Component: m.TermsPage }))} />
      <Route path="aviso-de-privacidad" lazy={() => import('@/pages/landing/PrivacyNoticePage').then((m) => ({ Component: m.PrivacyNoticePage }))} />
    </Route>
    {/* Páginas de un solo paso: sin menú */}
    <Route element={<LandingLayout simple />}>
      <Route path="empezar/gracias" lazy={() => import('@/pages/landing/StartTrialSentPage').then((m) => ({ Component: m.StartTrialSentPage }))} />
      <Route path="demo" lazy={() => import('@/pages/landing/DemoPage').then((m) => ({ Component: m.DemoPage }))} />
      <Route path="demo/video" lazy={() => import('@/pages/landing/DemoVideoPage').then((m) => ({ Component: m.DemoVideoPage }))} />
      <Route path="asesoria" lazy={() => import('@/pages/landing/AdvicePage').then((m) => ({ Component: m.AdvicePage }))} />
      <Route path="asesoria/gracias" lazy={() => import('@/pages/landing/AdviceSentPage').then((m) => ({ Component: m.AdviceSentPage }))} />
    </Route>
  </>
);
