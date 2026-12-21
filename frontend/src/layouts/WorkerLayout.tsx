import { useState } from 'react';
import { Navigate, Outlet, useSearchParams } from 'react-router';
import { DashboardShell } from '@/components/dashboard/ui/layout/DashboardShell';
import { WORKER_BOTTOM_NAV, WORKER_NAV, WORKER_USER_MENU } from '@/utils/data/dashboard/navigation';
import { TermsUpdateModal } from '@/components/dashboard/legal/TermsUpdateModal';
import { WorkerSkeleton } from '@/components/dashboard/ui/skeletons/WorkerSkeleton';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import type { TWorkerAppState, TWorkerOutletContext } from '@/types/layout';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { getInitials } from '@/utils/initials';
import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';

const APP_STATES: Record<string, TWorkerAppState> = { suspendida: 'suspended', vencido: 'expired', 'sin-conexion': 'offline' };

// App del trabajador: en celular, barra inferior; en escritorio, la misma barra lateral que el resto del panel.
export const WorkerLayout = () => {
  const [params] = useSearchParams();
  // Provisional: «Aceptar» solo cierra el modal; falta el POST /api/legal/worker/accept.
  const [legalAccepted, setLegalAccepted] = useState(false);
  const loading = useDemoLoading();
  const { data: session, isPending } = useGetWorkerMe();
  const context: TWorkerOutletContext = { appState: APP_STATES[params.get('estado') ?? ''] ?? 'normal' };

  if (isPending) {
    return (
      <div className="grid min-h-dvh place-items-center bg-page text-main">
        <Spinner label="Cargando tu panel…" />
      </div>
    );
  }
  if (!session) return <Navigate to="/iniciar-sesion?rol=trabajador" replace />;

  return (
    <>
      <DashboardShell
        nav={WORKER_NAV}
        exactUrls={['/trabajador']}
        user={{ ...WORKER_USER_MENU, name: session.fullName, email: `@${session.username}`, initials: getInitials(session.fullName) }}
        bottomNav={WORKER_BOTTOM_NAV}
      >
        <div id="content" className="w-full py-6">
          {loading ? <WorkerSkeleton /> : <Outlet context={context} />}
        </div>
      </DashboardShell>
      <TermsUpdateModal open={session.pendingLegal && !legalAccepted} onAccept={() => setLegalAccepted(true)} includeTerms={false} />
    </>
  );
};
