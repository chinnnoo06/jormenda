import { useNavigate } from 'react-router';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { LoginForm } from '@/components/dashboard/auth/login/LoginForm';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';

export const AdminLoginPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <AuthHeading title="Administración" before={<Badge tone="primary">Acceso interno</Badge>}>
        Entra con tu correo de administrador.
      </AuthHeading>
      <LoginForm account="admin" onSuccess={() => navigate('/admin', { replace: true })} />
    </>
  );
};
