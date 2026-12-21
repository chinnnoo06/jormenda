import { QueryClientProvider } from '@tanstack/react-query';
import { createBrowserRouter, createRoutesFromElements, Navigate, Route, RouterProvider } from 'react-router';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { ToastNotification } from '@/components/ui/ToastNotification';
import { LandingLayout } from '@/layouts/LandingLayout';
import { ServerErrorPage } from '@/pages/dashboard/errors/ServerErrorPage';
import { queryClient } from '@/services/queryClient';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route errorElement={<ServerErrorPage />} hydrateFallbackElement={<></>}>
      {/* --- Landing --- */}
      <Route element={<LandingLayout />}>
        <Route path="/" lazy={() => import('@/pages/landing/HomePage').then((m) => ({ Component: m.HomePage }))} />
      </Route>

      {/* --- Dashboard --- */}
      {/* Acceso */}
      <Route lazy={() => import('@/layouts/AuthLayout').then((m) => ({ Component: m.AuthLayout }))}>
        <Route path="iniciar-sesion" lazy={() => import('@/pages/dashboard/auth/LoginPage').then((m) => ({ Component: m.LoginPage }))} />
        <Route path="registro" lazy={() => import('@/pages/dashboard/auth/RegisterPage').then((m) => ({ Component: m.RegisterPage }))} />
        <Route path="verificar-correo" lazy={() => import('@/pages/dashboard/auth/VerifyEmailPage').then((m) => ({ Component: m.VerifyEmailPage }))} />
        <Route path="olvide-mi-contrasena" lazy={() => import('@/pages/dashboard/auth/ForgotPasswordPage').then((m) => ({ Component: m.ForgotPasswordPage }))} />
        <Route path="restablecer-contrasena" lazy={() => import('@/pages/dashboard/auth/ResetPasswordPage').then((m) => ({ Component: m.ResetPasswordPage }))} />
        <Route path="confirmar-correo" lazy={() => import('@/pages/dashboard/auth/ConfirmEmailPage').then((m) => ({ Component: m.ConfirmEmailPage }))} />
        <Route path="activar-cuenta" lazy={() => import('@/pages/dashboard/auth/ActivateAccountPage').then((m) => ({ Component: m.ActivateAccountPage }))} />
      </Route>

      {/* Dueño */}
      <Route path="empresa">
        {/* Estado de la empresa (sin aprobar o suspendida): reemplaza todo el panel */}
        <Route lazy={() => import('@/layouts/AuthLayout').then((m) => ({ Component: m.AuthLayout }))}>
          <Route path="sin-verificar" lazy={() => import('@/pages/dashboard/company-status/UnverifiedCompanyPage').then((m) => ({ Component: m.UnverifiedCompanyPage }))} />
          <Route path="suspendida" lazy={() => import('@/pages/dashboard/company-status/SuspendedPage').then((m) => ({ Component: m.SuspendedPage }))} />
        </Route>

        {/* Panel */}
        <Route lazy={() => import('@/layouts/OwnerLayout').then((m) => ({ Component: m.OwnerLayout }))}>
          <Route index element={<Navigate to="inicio" replace />} />
          <Route path="inicio" lazy={() => import('@/pages/dashboard/owner/OwnerHomePage').then((m) => ({ Component: m.OwnerHomePage }))} />
          <Route path="trabajadores" lazy={() => import('@/pages/dashboard/owner/WorkersPage').then((m) => ({ Component: m.WorkersPage }))} />
          <Route path="trabajadores/nuevo" lazy={() => import('@/pages/dashboard/owner/NewWorkerPage').then((m) => ({ Component: m.NewWorkerPage }))} />
          <Route path="trabajadores/:workerId" lazy={() => import('@/pages/dashboard/owner/WorkerDetailPage').then((m) => ({ Component: m.WorkerDetailPage }))} />
          <Route path="trabajadores/:workerId/editar" lazy={() => import('@/pages/dashboard/owner/EditWorkerPage').then((m) => ({ Component: m.EditWorkerPage }))} />
          <Route path="trabajadores/:workerId/semana" lazy={() => import('@/pages/dashboard/owner/WorkerWeekPage').then((m) => ({ Component: m.WorkerWeekPage }))} />
          <Route path="trabajadores/:workerId/registros" lazy={() => import('@/pages/dashboard/owner/WorkerRecordsPage').then((m) => ({ Component: m.WorkerRecordsPage }))} />
          <Route path="trabajadores/:workerId/condiciones" lazy={() => import('@/pages/dashboard/owner/WorkerConditionsPage').then((m) => ({ Component: m.WorkerConditionsPage }))} />
          <Route path="corte-semanal" lazy={() => import('@/pages/dashboard/owner/WeeklyCutPage').then((m) => ({ Component: m.WeeklyCutPage }))} />
          <Route path="correcciones" lazy={() => import('@/pages/dashboard/owner/CorrectionsPage').then((m) => ({ Component: m.CorrectionsPage }))} />
          <Route path="bitacora" lazy={() => import('@/pages/dashboard/owner/AuditLogPage').then((m) => ({ Component: m.AuditLogPage }))} />
          <Route path="notificaciones" lazy={() => import('@/pages/dashboard/owner/OwnerNotificationsPage').then((m) => ({ Component: m.OwnerNotificationsPage }))} />
          <Route path="avisos-legales" lazy={() => import('@/pages/dashboard/owner/LegalNoticesPage').then((m) => ({ Component: m.LegalNoticesPage }))} />
          <Route path="datos" lazy={() => import('@/pages/dashboard/owner/CompanyDataPage').then((m) => ({ Component: m.CompanyDataPage }))} />
          <Route path="datos/semana" lazy={() => import('@/pages/dashboard/owner/settings/WeekStartPage').then((m) => ({ Component: m.WeekStartPage }))} />
          <Route path="plan" lazy={() => import('@/pages/dashboard/owner/PlanPage').then((m) => ({ Component: m.PlanPage }))} />
          <Route path="perfil" lazy={() => import('@/pages/dashboard/owner/OwnerProfilePage').then((m) => ({ Component: m.OwnerProfilePage }))} />
          <Route path="perfil/cuenta" lazy={() => import('@/pages/dashboard/owner/settings/OwnerAccountPage').then((m) => ({ Component: m.OwnerAccountPage }))} />
          <Route path="perfil/contrasena" lazy={() => import('@/pages/dashboard/owner/settings/OwnerPasswordPage').then((m) => ({ Component: m.OwnerPasswordPage }))} />
          <Route path="perfil/apariencia" lazy={() => import('@/pages/dashboard/owner/settings/OwnerAppearancePage').then((m) => ({ Component: m.OwnerAppearancePage }))} />
        </Route>
      </Route>

      {/* Trabajador */}
      <Route path="trabajador" lazy={() => import('@/layouts/WorkerLayout').then((m) => ({ Component: m.WorkerLayout }))}>
        <Route index lazy={() => import('@/pages/dashboard/worker/WorkerHomePage').then((m) => ({ Component: m.WorkerHomePage }))} />
        <Route path="semana" lazy={() => import('@/pages/dashboard/worker/WorkerWeekPage').then((m) => ({ Component: m.WorkerWeekPage }))} />
        <Route path="historial" lazy={() => import('@/pages/dashboard/worker/WorkerHistoryPage').then((m) => ({ Component: m.WorkerHistoryPage }))} />
        <Route path="correcciones" lazy={() => import('@/pages/dashboard/worker/WorkerCorrectionsPage').then((m) => ({ Component: m.WorkerCorrectionsPage }))} />
        <Route path="correcciones/nueva" lazy={() => import('@/pages/dashboard/worker/NewCorrectionPage').then((m) => ({ Component: m.NewCorrectionPage }))} />
        <Route path="notificaciones" lazy={() => import('@/pages/dashboard/worker/WorkerNotificationsPage').then((m) => ({ Component: m.WorkerNotificationsPage }))} />
        <Route path="perfil" lazy={() => import('@/pages/dashboard/worker/WorkerProfilePage').then((m) => ({ Component: m.WorkerProfilePage }))} />
      </Route>

      {/* Administrador */}
      <Route path="admin">
        {/* Acceso (sin sesión), con el mismo layout que el de dueño y trabajador */}
        <Route lazy={() => import('@/layouts/AuthLayout').then((m) => ({ Component: m.AuthLayout }))}>
          <Route path="iniciar-sesion" lazy={() => import('@/pages/dashboard/auth/AdminLoginPage').then((m) => ({ Component: m.AdminLoginPage }))} />
          <Route path="olvide-mi-contrasena" lazy={() => import('@/pages/dashboard/auth/AdminForgotPasswordPage').then((m) => ({ Component: m.AdminForgotPasswordPage }))} />
          <Route path="restablecer-contrasena" lazy={() => import('@/pages/dashboard/auth/AdminResetPasswordPage').then((m) => ({ Component: m.AdminResetPasswordPage }))} />
          <Route path="confirmar-correo" lazy={() => import('@/pages/dashboard/auth/AdminConfirmEmailPage').then((m) => ({ Component: m.AdminConfirmEmailPage }))} />
        </Route>

        {/* Panel */}
        <Route lazy={() => import('@/layouts/AdminLayout').then((m) => ({ Component: m.AdminLayout }))}>
          <Route index element={<Navigate to="empresas" replace />} />
          <Route path="empresas" lazy={() => import('@/pages/dashboard/admin/company/AdminCompaniesPage').then((m) => ({ Component: m.AdminCompaniesPage }))} />
          <Route path="empresas/:companyId" lazy={() => import('@/pages/dashboard/admin/company/AdminCompanyDetailPage').then((m) => ({ Component: m.AdminCompanyDetailPage }))} />
          <Route path="empresas/:companyId/bitacora" lazy={() => import('@/pages/dashboard/admin/company/AdminCompanyAuditLogPage').then((m) => ({ Component: m.AdminCompanyAuditLogPage }))} />
          <Route path="invitaciones" lazy={() => import('@/pages/dashboard/admin/InvitationsPage').then((m) => ({ Component: m.InvitationsPage }))} />
          <Route path="mi-cuenta" lazy={() => import('@/pages/dashboard/admin/AdminAccountPage').then((m) => ({ Component: m.AdminAccountPage }))} />
          <Route path="mi-cuenta/contrasena" lazy={() => import('@/pages/dashboard/admin/settings/AdminPasswordPage').then((m) => ({ Component: m.AdminPasswordPage }))} />
          <Route path="mi-cuenta/apariencia" lazy={() => import('@/pages/dashboard/admin/settings/AdminAppearancePage').then((m) => ({ Component: m.AdminAppearancePage }))} />
        </Route>
      </Route>

      <Route path="*" lazy={() => import('@/pages/dashboard/NotFoundPage').then((m) => ({ Component: m.NotFoundPage }))} />
    </Route>,
  ),
);

export const AppRouter = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <RouterProvider router={router} />
      <ToastNotification />
    </ThemeProvider>
  </QueryClientProvider>
);
