import { Navigate, Route } from 'react-router';

// Rutas del dashboard (acceso, dueño, trabajador y administrador). AppRouter solo las monta.
export const dashboardRoutes = (
  <>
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
        <Route path="trabajadores" lazy={() => import('@/pages/dashboard/owner/workers/WorkersPage').then((m) => ({ Component: m.WorkersPage }))} />
        <Route path="trabajadores/:workerId" lazy={() => import('@/pages/dashboard/owner/workers/WorkerDetailPage').then((m) => ({ Component: m.WorkerDetailPage }))} />
        <Route path="trabajadores/:workerId/semana" lazy={() => import('@/pages/dashboard/owner/workers/WorkerWeekPage').then((m) => ({ Component: m.WorkerWeekPage }))} />
        <Route path="trabajadores/:workerId/registros" lazy={() => import('@/pages/dashboard/owner/workers/WorkerRecordsPage').then((m) => ({ Component: m.WorkerRecordsPage }))} />
        <Route path="trabajadores/:workerId/condiciones" lazy={() => import('@/pages/dashboard/owner/workers/WorkerConditionsPage').then((m) => ({ Component: m.WorkerConditionsPage }))} />
        <Route path="trabajadores/:workerId/incidencias" lazy={() => import('@/pages/dashboard/owner/workers/WorkerIncidentsPage').then((m) => ({ Component: m.WorkerIncidentsPage }))} />
        <Route path="corte-semanal" lazy={() => import('@/pages/dashboard/owner/WeeklyCutPage').then((m) => ({ Component: m.WeeklyCutPage }))} />
        <Route path="correcciones" lazy={() => import('@/pages/dashboard/owner/CorrectionsPage').then((m) => ({ Component: m.CorrectionsPage }))} />
        <Route path="reportes" lazy={() => import('@/pages/dashboard/owner/ReportsPage').then((m) => ({ Component: m.ReportsPage }))} />
        <Route path="bitacora" lazy={() => import('@/pages/dashboard/owner/AuditLogPage').then((m) => ({ Component: m.AuditLogPage }))} />
        <Route path="notificaciones" lazy={() => import('@/pages/dashboard/owner/OwnerNotificationsPage').then((m) => ({ Component: m.OwnerNotificationsPage }))} />
        <Route path="avisos-legales" lazy={() => import('@/pages/dashboard/owner/LegalNoticesPage').then((m) => ({ Component: m.LegalNoticesPage }))} />
        <Route path="ajustes" element={<Navigate to="perfil" replace />} />
        <Route path="ajustes/perfil" lazy={() => import('@/pages/dashboard/owner/settings/OwnerProfilePage').then((m) => ({ Component: m.OwnerProfilePage }))} />
        <Route path="ajustes/contrasena" lazy={() => import('@/pages/dashboard/owner/settings/OwnerPasswordPage').then((m) => ({ Component: m.OwnerPasswordPage }))} />
        <Route path="ajustes/apariencia" lazy={() => import('@/pages/dashboard/owner/settings/OwnerAppearancePage').then((m) => ({ Component: m.OwnerAppearancePage }))} />
        <Route path="ajustes/empresa" lazy={() => import('@/pages/dashboard/owner/settings/CompanyDataPage').then((m) => ({ Component: m.CompanyDataPage }))} />
        <Route path="ajustes/semana" lazy={() => import('@/pages/dashboard/owner/settings/WeekStartPage').then((m) => ({ Component: m.WeekStartPage }))} />
        <Route path="ajustes/plan" lazy={() => import('@/pages/dashboard/owner/settings/PlanPage').then((m) => ({ Component: m.PlanPage }))} />
        <Route path="ajustes/documentos" lazy={() => import('@/pages/dashboard/owner/settings/OwnerLegalDocumentsPage').then((m) => ({ Component: m.OwnerLegalDocumentsPage }))} />
        <Route path="ajustes/instalar" lazy={() => import('@/pages/dashboard/owner/settings/OwnerInstallAppPage').then((m) => ({ Component: m.OwnerInstallAppPage }))} />
      </Route>
    </Route>

    {/* Trabajador */}
    <Route path="trabajador">
      {/* Estado de la empresa (sin aprobar o suspendida): reemplaza toda la app */}
      <Route lazy={() => import('@/layouts/AuthLayout').then((m) => ({ Component: m.AuthLayout }))}>
        <Route path="sin-verificar" lazy={() => import('@/pages/dashboard/company-status/WorkerUnverifiedCompanyPage').then((m) => ({ Component: m.WorkerUnverifiedCompanyPage }))} />
        <Route path="suspendida" lazy={() => import('@/pages/dashboard/company-status/WorkerSuspendedPage').then((m) => ({ Component: m.WorkerSuspendedPage }))} />
      </Route>

      {/* App */}
      <Route lazy={() => import('@/layouts/WorkerLayout').then((m) => ({ Component: m.WorkerLayout }))}>
        <Route index lazy={() => import('@/pages/dashboard/worker/WorkerHomePage').then((m) => ({ Component: m.WorkerHomePage }))} />
        <Route path="semana" lazy={() => import('@/pages/dashboard/worker/WorkerWeekPage').then((m) => ({ Component: m.WorkerWeekPage }))} />
        <Route path="historial" lazy={() => import('@/pages/dashboard/worker/WorkerHistoryPage').then((m) => ({ Component: m.WorkerHistoryPage }))} />
        <Route path="correcciones" lazy={() => import('@/pages/dashboard/worker/WorkerCorrectionsPage').then((m) => ({ Component: m.WorkerCorrectionsPage }))} />
        <Route path="notificaciones" lazy={() => import('@/pages/dashboard/worker/WorkerNotificationsPage').then((m) => ({ Component: m.WorkerNotificationsPage }))} />
        <Route path="ajustes" element={<Navigate to="perfil" replace />} />
        <Route path="ajustes/perfil" lazy={() => import('@/pages/dashboard/worker/settings/WorkerProfilePage').then((m) => ({ Component: m.WorkerProfilePage }))} />
        <Route path="ajustes/apariencia" lazy={() => import('@/pages/dashboard/worker/settings/WorkerAppearancePage').then((m) => ({ Component: m.WorkerAppearancePage }))} />
        <Route path="ajustes/empresa" lazy={() => import('@/pages/dashboard/worker/settings/WorkerCompanyPage').then((m) => ({ Component: m.WorkerCompanyPage }))} />
        <Route path="ajustes/documentos" lazy={() => import('@/pages/dashboard/worker/settings/WorkerLegalDocumentsPage').then((m) => ({ Component: m.WorkerLegalDocumentsPage }))} />
        <Route path="ajustes/instalar" lazy={() => import('@/pages/dashboard/worker/settings/WorkerInstallAppPage').then((m) => ({ Component: m.WorkerInstallAppPage }))} />
      </Route>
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
        <Route path="empresas" lazy={() => import('@/pages/dashboard/admin/companies/AdminCompaniesPage').then((m) => ({ Component: m.AdminCompaniesPage }))} />
        <Route path="empresas/:companyId" lazy={() => import('@/pages/dashboard/admin/companies/AdminCompanyDetailPage').then((m) => ({ Component: m.AdminCompanyDetailPage }))} />
        <Route path="empresas/:companyId/bitacora" lazy={() => import('@/pages/dashboard/admin/companies/AdminCompanyAuditLogPage').then((m) => ({ Component: m.AdminCompanyAuditLogPage }))} />
        <Route path="invitaciones" lazy={() => import('@/pages/dashboard/admin/InvitationsPage').then((m) => ({ Component: m.InvitationsPage }))} />
        <Route path="ajustes" element={<Navigate to="perfil" replace />} />
        <Route path="ajustes/perfil" lazy={() => import('@/pages/dashboard/admin/settings/AdminProfilePage').then((m) => ({ Component: m.AdminProfilePage }))} />
        <Route path="ajustes/contrasena" lazy={() => import('@/pages/dashboard/admin/settings/AdminPasswordPage').then((m) => ({ Component: m.AdminPasswordPage }))} />
        <Route path="ajustes/apariencia" lazy={() => import('@/pages/dashboard/admin/settings/AdminAppearancePage').then((m) => ({ Component: m.AdminAppearancePage }))} />
        <Route path="ajustes/instalar" lazy={() => import('@/pages/dashboard/admin/settings/AdminInstallAppPage').then((m) => ({ Component: m.AdminInstallAppPage }))} />
      </Route>
    </Route>
  </>
);
