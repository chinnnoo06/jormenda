import { useState } from 'react';
import { Navigate, Outlet, useSearchParams } from 'react-router';
import { DashboardShell } from '@/components/dashboard/ui/layout/DashboardShell';
import { OWNER_BOTTOM_NAV, OWNER_COMPANY_LINKS, OWNER_NAV, OWNER_USER_MENU } from '@/utils/data/dashboard/navigation';
import { TermsUpdateModal } from '@/components/dashboard/legal/TermsUpdateModal';
import { PlanSidebarCard } from '@/components/dashboard/service/PlanSidebarCard';
import { ServiceBanner } from '@/components/dashboard/service/ServiceBanner';
import type { TOwnerOutletContext, TServiceBannerState } from '@/types/layout';
import { WORKERS } from '@/utils/data/workers';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { getInitials } from '@/utils/initials';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';

// Estados de ejemplo del panel (?servicio=gracia | vencido). Por defecto, el servicio está por vencer.
const SERVICE_STATES: Record<string, TServiceBannerState> = { gracia: 'grace', vencido: 'expired' };

const PEOPLE = WORKERS.filter((worker) => worker.status === 'active').map((worker) => ({
  name: worker.name,
  detail: worker.position,
  url: `/empresa/trabajadores/${worker.id}`,
}));

export const OwnerLayout = () => {
  const [params] = useSearchParams();
  // Provisional: «Aceptar» solo cierra el modal; falta el POST /api/legal/owner/accept.
  const [legalAccepted, setLegalAccepted] = useState(false);
  const { data: session, isPending } = useGetOwnerMe();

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
  const service = SERVICE_STATES[params.get('servicio') ?? ''] ?? 'expiring';
  const context: TOwnerOutletContext = { readOnly: service === 'expired' };

  return (
    <>
      <DashboardShell
        nav={OWNER_NAV}
        bottomNav={OWNER_BOTTOM_NAV}
        company={{ name: companyName, detail: session.company.legalName, initials: getInitials(companyName), links: OWNER_COMPANY_LINKS }}
        user={{ ...OWNER_USER_MENU, name: session.fullName, email: session.email, initials: getInitials(session.fullName) }}
        people={PEOPLE}
        sidebarFooter={<PlanSidebarCard />}
        banner={<ServiceBanner state={service} />}
      >
        <Outlet context={context} />
      </DashboardShell>
      <TermsUpdateModal open={session.pendingLegal && !legalAccepted} onAccept={() => setLegalAccepted(true)} />
    </>
  );
};
