import { ADMIN_SETTINGS_DESCRIPTION, ADMIN_SETTINGS_NAV, ADMIN_SETTINGS_TITLE } from '@/components/dashboard/admin/adminSettingsNav';
import { ChangePasswordForm } from '@/components/dashboard/admin/account/ChangePasswordForm';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { Card } from '@/components/dashboard/ui/data-display/Card';

// /admin/mi-cuenta/contrasena
export const AdminPasswordPage = () => (
  <SettingsLayout title={ADMIN_SETTINGS_TITLE} description={ADMIN_SETTINGS_DESCRIPTION} nav={ADMIN_SETTINGS_NAV}>
    <Card title="Contraseña" description="Cámbiala si crees que alguien más la conoce. Cerramos tu sesión en los demás dispositivos.">
      <ChangePasswordForm />
    </Card>
  </SettingsLayout>
);
