import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { InstallAppPanel } from '@/components/dashboard/settings/InstallAppPanel';

// /empresa/ajustes/instalar
export const OwnerInstallAppPage = () => (
  <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
    <Card title="Instalar la app" description="Abre Jormenda como una app desde tu celular o tu computadora.">
      <InstallAppPanel />
    </Card>
  </SettingsLayout>
);
