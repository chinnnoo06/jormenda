import { ADMIN_SETTINGS_DESCRIPTION, ADMIN_SETTINGS_NAV, ADMIN_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { ChangePasswordForm } from '@/components/dashboard/admin/settings/ChangePasswordForm';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { Card } from '@/components/dashboard/ui/data-display/Card';

// /admin/ajustes/contrasena
export const AdminPasswordPage = () => (
  <SettingsLayout title={ADMIN_SETTINGS_TITLE} description={ADMIN_SETTINGS_DESCRIPTION} nav={ADMIN_SETTINGS_NAV}>
    <Card title="Contraseña" description="Cámbiala si crees que alguien más la conoce. Cerramos tu sesión en los demás dispositivos.">
      <ChangePasswordForm />
    </Card>
  </SettingsLayout>
);
