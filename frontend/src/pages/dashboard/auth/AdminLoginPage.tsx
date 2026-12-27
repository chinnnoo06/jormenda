import { Navigate, useNavigate } from 'react-router';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { AdminLoginForm } from '@/components/dashboard/auth/login/AdminLoginForm';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { useGetAdminMe } from '@/hooks/auth/useGetAdminMe';

export const AdminLoginPage = () => {
  const navigate = useNavigate();
  const { data: session, isPending, fetchStatus } = useGetAdminMe();

  if (isPending && fetchStatus !== 'paused') return <Spinner label="Cargando…" />;
  if (session) return <Navigate to="/admin" replace />;

  return (
    <>
      <AuthHeading title="Administración" before={<Badge tone="primary">Acceso interno</Badge>} description="Entra con tu correo de administrador." />
      <AdminLoginForm onSuccess={() => navigate('/admin', { replace: true })} />
    </>
  );
};
