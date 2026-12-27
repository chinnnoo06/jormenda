import { WORKER_SETTINGS_DESCRIPTION, WORKER_SETTINGS_NAV, WORKER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { CardSkeleton } from '@/components/dashboard/ui/skeletons/CardSkeleton';
import { WorkerJobCard } from '@/components/dashboard/worker/settings/WorkerJobCard';
import { WorkerProfileCard } from '@/components/dashboard/worker/settings/WorkerProfileCard';
import { OfflineUnavailable } from '@/components/dashboard/worker/offline/OfflineUnavailable';
import { useGetWorkerProfile } from '@/hooks/user/worker/useGetWorkerProfile';

// /trabajador/ajustes/perfil — solo lectura: sus datos los registra el patrón.
export const WorkerProfilePage = () => {
  const { data: profile, fetchStatus } = useGetWorkerProfile();

  return (
    <SettingsLayout title={WORKER_SETTINGS_TITLE} description={WORKER_SETTINGS_DESCRIPTION} nav={WORKER_SETTINGS_NAV}>
      {profile === undefined && fetchStatus === 'paused' ? (
        <OfflineUnavailable />
      ) : profile === undefined ? (
        <>
          <CardSkeleton fields={4} />
          <CardSkeleton fields={6} />
        </>
      ) : (
        <>
          <WorkerProfileCard profile={profile} />
          <WorkerJobCard profile={profile} />
        </>
      )}
    </SettingsLayout>
  );
};
