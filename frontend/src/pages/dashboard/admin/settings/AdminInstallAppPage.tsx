import { ADMIN_SETTINGS_DESCRIPTION, ADMIN_SETTINGS_NAV, ADMIN_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { InstallAppPanel } from '@/components/dashboard/settings/InstallAppPanel';

// /admin/ajustes/instalar
export const AdminInstallAppPage = () => (
  <SettingsLayout title={ADMIN_SETTINGS_TITLE} description={ADMIN_SETTINGS_DESCRIPTION} nav={ADMIN_SETTINGS_NAV}>
    <Card title="Instalar la app" description="Abre Jormenda como una app desde tu celular o tu computadora.">
      <InstallAppPanel />
    </Card>
  </SettingsLayout>
);
