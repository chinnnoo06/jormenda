import { Navigate } from 'react-router';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { WorkerSignOutButton } from '@/components/dashboard/company-status/WorkerSignOutButton';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';

// /trabajador/suspendida — reemplaza toda la app mientras la empresa está suspendida (el backend bloquea todo, también consultar).
// Sin motivo ni contacto: el trabajador lo resuelve con su patrón, no con Jormenda.
export const WorkerSuspendedPage = () => {
  const { data: session, isPending } = useGetWorkerMe();

  if (isPending) return <Spinner label="Cargando…" />;
  if (!session) return <Navigate to="/iniciar-sesion?rol=trabajador" replace />;
  if (!session.company.isSuspended) return <Navigate to="/trabajador" replace />;

  return (
    <>
      <AuthHeading
        title="Tu empresa está suspendida por ahora"
        before={<Badge tone="alert">Suspendida</Badge>}
        description={
          <>
            Mientras <strong className="font-medium text-main">{session.company.tradeName}</strong> esté suspendida no puedes marcar ni consultar tus horas. Tus registros se conservan completos. Habla con tu patrón.
          </>
        }
      />
      <div>
        <WorkerSignOutButton />
      </div>
    </>
  );
};
