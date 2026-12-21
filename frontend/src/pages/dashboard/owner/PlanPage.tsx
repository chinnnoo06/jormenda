import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/components/dashboard/owner/ownerSettingsNav';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { BillingPanel } from '@/components/dashboard/settings/forms/BillingPanel';

// /empresa/plan
export const PlanPage = () => (
  <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
    <Card title="Plan" description="Cuántos trabajadores puedes tener y hasta cuándo está pagado tu servicio.">
      <BillingPanel />
    </Card>
  </SettingsLayout>
);
