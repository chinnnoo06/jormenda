import { Navigate, Outlet } from 'react-router';
import { DashboardShell } from '@/components/dashboard/ui/layout/DashboardShell';
import { ADMIN_BOTTOM_NAV, ADMIN_NAV, ADMIN_USER_MENU } from '@/utils/data/dashboard/navigation';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { getInitials } from '@/utils/dashboard/initials';
import { useGetAdminMe } from '@/hooks/auth/useGetAdminMe';

export const AdminLayout = () => {
  const { data: session, isPending } = useGetAdminMe();

  if (isPending) {
    return (
      <div className="grid min-h-dvh place-items-center bg-page text-main">
        <Spinner label="Cargando tu panel…" />
      </div>
    );
  }
  if (!session) return <Navigate to="/admin/iniciar-sesion" replace />;

  return (
    <DashboardShell
      nav={ADMIN_NAV}
      bottomNav={ADMIN_BOTTOM_NAV}
      user={{ ...ADMIN_USER_MENU, name: session.name, email: session.email, initials: getInitials(session.name) }}
    >
      <Outlet />
    </DashboardShell>
  );
};
