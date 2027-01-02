import { Navigate } from 'react-router';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { WorkerSignOutButton } from '@/components/dashboard/company-status/WorkerSignOutButton';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';

// /trabajador/bloqueada: la prueba de su empresa terminó sin contratar. Sus registros se conservan; habla con su patrón.
export const WorkerLockedPage = () => {
  const { data: session, isPending } = useGetWorkerMe();

  if (isPending) return <Spinner label="Cargando…" />;
  if (!session) return <Navigate to="/iniciar-sesion?rol=trabajador" replace />;
  if (session.company.isSuspended) return <Navigate to="/trabajador/suspendida" replace />;
  if (session.company.serviceStatus !== 'trial_locked') return <Navigate to="/trabajador" replace />;

  return (
    <>
      <AuthHeading
        title="Tu empresa no está activa por ahora"
        before={<Badge tone="alert">Sin servicio</Badge>}
        description={
          <>
            Cuando <strong className="font-medium text-main">{session.company.tradeName}</strong> contrate Jormenda vas a poder marcar y ver tus horas aquí. Tus registros se conservan. Habla con tu patrón.
          </>
        }
      />
      <div>
        <WorkerSignOutButton />
      </div>
    </>
  );
};
