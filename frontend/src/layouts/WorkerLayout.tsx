import { Navigate, Outlet } from 'react-router';
import { DashboardShell } from '@/components/dashboard/ui/layout/DashboardShell';
import { WORKER_BOTTOM_NAV, WORKER_COMPANY_LINKS, WORKER_NAV, WORKER_USER_MENU, withBottomNavBadges, withNavBadges } from '@/utils/data/dashboard/navigation';
import { LegalUpdateModal } from '@/components/dashboard/legal/LegalUpdateModal';
import { AcceptWorkerLegalForm } from '@/components/dashboard/worker/legal/AcceptWorkerLegalForm';
import { WorkerServiceBanner } from '@/components/dashboard/worker/service-periods/WorkerServiceBanner';
import { WorkerOfflineBanner } from '@/components/dashboard/worker/offline/WorkerOfflineBanner';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/initials';
import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';
import { useGetUnreadNotificationsCountForWorker } from '@/hooks/notification/useGetUnreadNotificationsCountForWorker';
import { useOnline } from '@/hooks/ui/useOnline';

export const WorkerLayout = () => {
  const { data: session, isPending } = useGetWorkerMe();
  const canOperate = session?.company.validationStatus === 'approved' && !session.company.isSuspended;
  const { data: unreadCount = 0 } = useGetUnreadNotificationsCountForWorker({ enabled: canOperate });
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
  if (session.company.validationStatus !== 'approved') return <Navigate to="/trabajador/sin-verificar" replace />;

  const companyName = session.company.tradeName ?? session.company.legalName;
  const badges = { '/trabajador/notificaciones': unreadCount };

  return (
    <>
      <DashboardShell
        nav={withNavBadges(WORKER_NAV, badges)}
        company={{ name: companyName, detail: session.company.tradeName ? session.company.legalName : undefined, initials: getInitials(companyName), logo: getUploadUrl('companies', session.company.logo), links: WORKER_COMPANY_LINKS }}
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
        {/* readOnly: con el servicio vencido o sin conexión consulta, pero no marca ni pide correcciones. */}
        <Outlet context={session.company.serviceStatus === 'expired' || !online} />
      </DashboardShell>
      <LegalUpdateModal open={session.pendingLegal} title="Hay una nueva versión del aviso de privacidad">
        <AcceptWorkerLegalForm />
      </LegalUpdateModal>
    </>
  );
};
