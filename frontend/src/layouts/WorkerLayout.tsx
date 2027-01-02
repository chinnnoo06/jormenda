import { Navigate, Outlet } from 'react-router';
import { DashboardShell } from '@/components/dashboard/ui/layout/DashboardShell';
import { WORKER_BOTTOM_NAV, WORKER_COMPANY_LINKS, WORKER_NAV, WORKER_USER_MENU, withBottomNavBadges, withNavBadges } from '@/utils/data/dashboard/navigation';
import { LegalUpdateModal } from '@/components/dashboard/legal/LegalUpdateModal';
import { AcceptWorkerLegalForm } from '@/components/dashboard/worker/legal/AcceptWorkerLegalForm';
import { WorkerServiceBanner } from '@/components/dashboard/worker/service-periods/WorkerServiceBanner';
import { WorkerOfflineBanner } from '@/components/dashboard/worker/offline/WorkerOfflineBanner';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/dashboard/initials';
import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';
import { useGetUnreadNotificationsCountForWorker } from '@/hooks/notification/useGetUnreadNotificationsCountForWorker';
import { useOnline } from '@/hooks/dashboard/useOnline';
import { isReadOnlyService } from '@/utils/dashboard/servicePeriodStatus';

export const WorkerLayout = () => {
  const { data: session, isPending } = useGetWorkerMe();
  const canEnter = !!session && session.company.serviceStatus !== 'suspended' && session.company.serviceStatus !== 'trial_locked';
  const { data: unreadCount = 0 } = useGetUnreadNotificationsCountForWorker({ enabled: canEnter });
  const online = useOnline();

  if (isPending) {
    return (
      <div className="grid min-h-dvh place-items-center bg-page text-main">
        <Spinner label="Cargando tu panel…" />
      </div>
    );
  }
  if (!session) return <Navigate to="/iniciar-sesion?rol=trabajador" replace />;
  if (session.company.isSuspended) return <Navigate to="/trabajador/suspendida" replace />;
  if (session.company.serviceStatus === 'trial_locked') return <Navigate to="/trabajador/bloqueada" replace />;

  const companyName = session.company.tradeName;
  const badges = { '/trabajador/notificaciones': unreadCount };

  return (
    <>
      <DashboardShell
        nav={withNavBadges(WORKER_NAV, badges)}
        company={{ name: companyName, detail: session.company.legalName ?? undefined, initials: getInitials(companyName), logo: getUploadUrl('companies', session.company.logo), links: WORKER_COMPANY_LINKS }}
        exactUrls={['/trabajador']}
        user={{ ...WORKER_USER_MENU, name: session.fullName, email: `@${session.username}`, initials: getInitials(session.fullName), avatar: getUploadUrl('workers', session.avatar) }}
        bottomNav={withBottomNavBadges(WORKER_BOTTOM_NAV, badges)}
        banner={
          <>
            <WorkerOfflineBanner timeZone={session.company.timeZone} />
            <WorkerServiceBanner serviceStatus={session.company.serviceStatus} />
          </>
        }
      >
        {/* readOnly: con la prueba terminada, el servicio vencido o sin conexión consulta, pero no marca ni pide correcciones. */}
        <Outlet context={isReadOnlyService(session.company.serviceStatus) || !online} />
      </DashboardShell>
      <LegalUpdateModal open={session.pendingLegal} title="Hay una nueva versión del aviso de privacidad">
        <AcceptWorkerLegalForm />
      </LegalUpdateModal>
    </>
  );
};
