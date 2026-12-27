import { Navigate, Outlet } from 'react-router';
import { DashboardShell } from '@/components/dashboard/ui/layout/DashboardShell';
import { OWNER_BOTTOM_NAV, OWNER_COMPANY_LINKS, OWNER_NAV, OWNER_USER_MENU, withBottomNavBadges, withNavBadges } from '@/utils/data/dashboard/navigation';
import { LegalUpdateModal } from '@/components/dashboard/legal/LegalUpdateModal';
import { AcceptOwnerLegalForm } from '@/components/dashboard/owner/legal/AcceptOwnerLegalForm';
import { PlanSidebarCard } from '@/components/dashboard/owner/service-periods/PlanSidebarCard';
import { ServiceBanner } from '@/components/dashboard/owner/service-periods/ServiceBanner';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/initials';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import { useGetUnreadNotificationsCountForOwner } from '@/hooks/notification/useGetUnreadNotificationsCountForOwner';
import { useGetPendingCorrectionsCount } from '@/hooks/workday/correction/useGetPendingCorrectionsCount';
import { useGetWorkers } from '@/hooks/user/worker/useGetWorkers';
import { useSearch } from '@/hooks/ui/useSearch';

export const OwnerLayout = () => {
  const { data: session, isPending } = useGetOwnerMe();
  // El buscador (⌘K) pide a los trabajadores solo cuando se escribe algo.
  const peopleSearch = useSearch();
  const { workers } = useGetWorkers({ search: peopleSearch.debouncedSearch, enabled: peopleSearch.debouncedSearch !== '' });
  const canOperate = session?.company.validationStatus === 'approved' && !session.company.isSuspended;
  const { data: unreadCount = 0 } = useGetUnreadNotificationsCountForOwner({ enabled: canOperate });
  const { data: pendingCorrections = 0 } = useGetPendingCorrectionsCount({ enabled: canOperate });

  if (isPending) {
    return (
      <div className="grid min-h-dvh place-items-center bg-page text-main">
        <Spinner label="Cargando tu panel…" />
      </div>
    );
  }
  if (!session) return <Navigate to="/iniciar-sesion?rol=dueno" replace />;
  if (session.company.isSuspended) return <Navigate to="/empresa/suspendida" replace />;
  if (session.company.validationStatus !== 'approved') return <Navigate to="/empresa/sin-verificar" replace />;

  const companyName = session.company.tradeName ?? session.company.legalName;
  const badges = { '/empresa/notificaciones': unreadCount, '/empresa/correcciones': pendingCorrections };

  return (
    <>
      <DashboardShell
        nav={withNavBadges(OWNER_NAV, badges)}
        bottomNav={withBottomNavBadges(OWNER_BOTTOM_NAV, badges)}
        company={{ name: companyName, detail: session.company.tradeName ? session.company.legalName : undefined, initials: getInitials(companyName), logo: getUploadUrl('companies', session.company.logo), links: OWNER_COMPANY_LINKS }}
        user={{ ...OWNER_USER_MENU, name: session.fullName, email: session.email, initials: getInitials(session.fullName), avatar: getUploadUrl('owners', session.avatar) }}
        people={peopleSearch.debouncedSearch ? workers.map((worker) => ({
          name: worker.fullName,
          detail: worker.isActive ? worker.position : 'De baja',
          url: `/empresa/trabajadores/${worker.publicId}`,
          keywords: [worker.username, worker.employeeNumber ?? ''],
        })) : []}
        onPeopleSearch={peopleSearch.actions.setSearchTerm}
        sidebarFooter={<PlanSidebarCard />}
        banner={<ServiceBanner />}
      >
        <Outlet context={session.company.serviceStatus === 'expired'} />
      </DashboardShell>
      <LegalUpdateModal open={session.pendingLegal} title="Actualizamos el aviso de privacidad y los términos">
        <AcceptOwnerLegalForm />
      </LegalUpdateModal>
    </>
  );
};
