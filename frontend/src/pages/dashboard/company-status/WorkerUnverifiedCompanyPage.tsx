import { Navigate } from 'react-router';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';

// /trabajador/sin-verificar — empresa pendiente o rechazada. En la práctica no pasa (el trabajador se da de alta con la empresa
// aprobada), pero el backend lo cubre con 403 y aquí tampoco se deja suelto. Sin el motivo del rechazo: es del dueño.
export const WorkerUnverifiedCompanyPage = () => {
  const { data: session, isPending } = useGetWorkerMe();

  if (isPending) return <Spinner label="Cargando…" />;
  if (!session) return <Navigate to="/iniciar-sesion?rol=trabajador" replace />;
  if (session.company.isSuspended) return <Navigate to="/trabajador/suspendida" replace />;
  if (session.company.validationStatus === 'approved') return <Navigate to="/trabajador" replace />;

  const companyName = session.company.tradeName ?? session.company.legalName;

  return (
    <AuthHeading
      title="Tu empresa todavía no está activa"
      before={<Badge tone="alert">Sin activar</Badge>}
      description={
        <>
          Cuando <strong className="font-medium text-main">{companyName}</strong> quede activa vas a poder marcar tu jornada aquí. Habla con tu patrón.
        </>
      }
    />
  );
};
