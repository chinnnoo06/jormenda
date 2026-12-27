import { WORKER_SETTINGS_DESCRIPTION, WORKER_SETTINGS_NAV, WORKER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { WorkerCompanyCard } from '@/components/dashboard/worker/settings/WorkerCompanyCard';
import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';

// /trabajador/ajustes/empresa — solo lectura, con la empresa de la sesión (el layout ya la tiene: sin otra consulta).
export const WorkerCompanyPage = () => {
  const { data: session } = useGetWorkerMe();

  return (
    <SettingsLayout title={WORKER_SETTINGS_TITLE} description={WORKER_SETTINGS_DESCRIPTION} nav={WORKER_SETTINGS_NAV}>
      {session && <WorkerCompanyCard company={session.company} />}
    </SettingsLayout>
  );
};
