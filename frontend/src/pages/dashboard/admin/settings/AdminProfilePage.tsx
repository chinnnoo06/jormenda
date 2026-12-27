import { ADMIN_SETTINGS_DESCRIPTION, ADMIN_SETTINGS_NAV, ADMIN_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { RequestEmailChangeForm } from '@/components/dashboard/admin/settings/RequestEmailChangeForm';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { CardSkeleton } from '@/components/dashboard/ui/skeletons/CardSkeleton';
import { useGetAdminProfile } from '@/hooks/user/admin/useGetAdminProfile';
import { formatDateTime } from '@/utils/formatDate';

// /admin/ajustes/perfil
export const AdminProfilePage = () => {
  const { data: admin } = useGetAdminProfile();

  return (
    <SettingsLayout title={ADMIN_SETTINGS_TITLE} description={ADMIN_SETTINGS_DESCRIPTION} nav={ADMIN_SETTINGS_NAV}>
      {admin === undefined ? (
        <>
          <CardSkeleton />
          <CardSkeleton fields={3} />
        </>
      ) : (
        <>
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
            <RequestEmailChangeForm currentEmail={admin.email} pendingEmail={admin.pendingEmail} />
          </Card>
        </>
      )}
    </SettingsLayout>
  );
};
