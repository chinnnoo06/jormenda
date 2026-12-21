import { ADMIN_SETTINGS_DESCRIPTION, ADMIN_SETTINGS_NAV, ADMIN_SETTINGS_TITLE } from '@/components/dashboard/admin/adminSettingsNav';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { AppearanceForm } from '@/components/dashboard/settings/forms/AppearanceForm';

export const AdminAppearancePage = () => (
  <SettingsLayout title={ADMIN_SETTINGS_TITLE} description={ADMIN_SETTINGS_DESCRIPTION} nav={ADMIN_SETTINGS_NAV}>
    <Card title="Apariencia" description="Elige entre el tema claro, el oscuro o el de tu sistema.">
      <AppearanceForm />
    </Card>
  </SettingsLayout>
);
