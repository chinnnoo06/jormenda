import { ADMIN_SETTINGS_DESCRIPTION, ADMIN_SETTINGS_NAV, ADMIN_SETTINGS_TITLE } from '@/components/dashboard/admin/adminSettingsNav';
import { RequestEmailChangeForm } from '@/components/dashboard/admin/account/RequestEmailChangeForm';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { useGetAdminMe } from '@/hooks/auth/useGetAdminMe';
import { formatDateTime } from '@/utils/formatDate';

// /admin/mi-cuenta
export const AdminAccountPage = () => {
  const { data: admin } = useGetAdminMe();

  // AdminLayout ya revisó la sesión: aquí siempre hay un admin.
  if (!admin) return null;

  return (
    <SettingsLayout title={ADMIN_SETTINGS_TITLE} description={ADMIN_SETTINGS_DESCRIPTION} nav={ADMIN_SETTINGS_NAV}>
      <Card title="Tus datos" description="Así quedó registrada tu cuenta.">
        <FormSection>
          <div className="flex flex-col gap-2">
            <Label htmlFor="admin-name">Nombre</Label>
            <Input id="admin-name" value={admin.name} disabled readOnly />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="admin-last-access">Último acceso</Label>
            <Input id="admin-last-access" value={admin.lastAccessAt ? formatDateTime(admin.lastAccessAt) : '—'} disabled readOnly />
          </div>
        </FormSection>
      </Card>
      <Card title="Correo" description="El correo con el que entras al panel.">
        <RequestEmailChangeForm currentEmail={admin.email} />
      </Card>
    </SettingsLayout>
  );
};
