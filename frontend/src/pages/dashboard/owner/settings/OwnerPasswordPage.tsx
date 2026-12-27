import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { ChangePasswordForm } from '@/components/dashboard/owner/settings/ChangePasswordForm';

// /empresa/ajustes/contrasena
export const OwnerPasswordPage = () => (
  <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
    <Card title="Contraseña" description="Cámbiala si crees que alguien más la conoce. Cerramos tu sesión en los demás dispositivos.">
      <ChangePasswordForm />
    </Card>
  </SettingsLayout>
);
