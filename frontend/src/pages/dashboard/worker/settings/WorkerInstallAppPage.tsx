import { WORKER_SETTINGS_DESCRIPTION, WORKER_SETTINGS_NAV, WORKER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { InstallAppPanel } from '@/components/dashboard/settings/InstallAppPanel';

// /trabajador/ajustes/instalar
export const WorkerInstallAppPage = () => (
  <SettingsLayout title={WORKER_SETTINGS_TITLE} description={WORKER_SETTINGS_DESCRIPTION} nav={WORKER_SETTINGS_NAV}>
    <Card title="Instalar la app" description="Abre Jormenda como una app desde tu celular, para marcar tu jornada más rápido.">
      <InstallAppPanel />
    </Card>
  </SettingsLayout>
);
