import { WORKER_SETTINGS_DESCRIPTION, WORKER_SETTINGS_NAV, WORKER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { AppearanceForm } from '@/components/dashboard/settings/forms/AppearanceForm';

// /trabajador/ajustes/apariencia
export const WorkerAppearancePage = () => (
  <SettingsLayout title={WORKER_SETTINGS_TITLE} description={WORKER_SETTINGS_DESCRIPTION} nav={WORKER_SETTINGS_NAV}>
    <Card title="Apariencia" description="Elige entre el tema claro, el oscuro o el de tu sistema.">
      <AppearanceForm />
    </Card>
  </SettingsLayout>
);
