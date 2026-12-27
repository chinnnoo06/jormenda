import { useOutletContext } from 'react-router';
import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { CardSkeleton } from '@/components/dashboard/ui/skeletons/CardSkeleton';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { WeekStartForm } from '@/components/dashboard/owner/settings/WeekStartForm';
import { useGetCompanyForOwner } from '@/hooks/company/useGetCompanyForOwner';

// /empresa/ajustes/semana
export const WeekStartPage = () => {
  const readOnly = useOutletContext<boolean>();
  const { data: company } = useGetCompanyForOwner();

  return (
    <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
      {company ? (
        <Card title="Semana laboral" description="El día en que empieza cada semana. Con él se cuentan las horas extra, el tope semanal y el corte.">
          <WeekStartForm company={company} readOnly={readOnly} />
        </Card>
      ) : (
        <CardSkeleton fields={2} />
      )}
    </SettingsLayout>
  );
};
