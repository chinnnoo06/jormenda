import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router';
import { AppUpdatePrompt } from '@/components/ui/AppUpdatePrompt';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { ToastNotification } from '@/components/ui/ToastNotification';
import { ServerErrorPage } from '@/pages/dashboard/errors/ServerErrorPage';
import { dashboardRoutes } from '@/routes/dashboardRoutes';
import { landingRoutes } from '@/routes/landingRoutes';
import { persistOptions, queryClient } from '@/services/queryClient';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route errorElement={<ServerErrorPage />} hydrateFallbackElement={<></>}>
      {/* --- Landing (routes/landingRoutes.tsx) --- */}
      {landingRoutes}

      {/* --- Dashboard (routes/dashboardRoutes.tsx) --- */}
      {dashboardRoutes}

      <Route path="*" lazy={() => import('@/pages/dashboard/errors/NotFoundPage').then((m) => ({ Component: m.NotFoundPage }))} />
    </Route>,
  ),
);

export const AppRouter = () => (
  <PersistQueryClientProvider client={queryClient} persistOptions={persistOptions}>
    <ThemeProvider>
      <RouterProvider router={router} />
      <ToastNotification />
      <AppUpdatePrompt />
    </ThemeProvider>
  </PersistQueryClientProvider>
);
