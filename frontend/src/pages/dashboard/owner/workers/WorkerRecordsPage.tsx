import { useParams } from 'react-router';
import { WorkerDetailLayout } from '@/components/dashboard/owner/workers/detail/WorkerDetailLayout';
import { WorkerRecordsContent } from '@/components/dashboard/owner/workers/records/WorkerRecordsContent';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import { useGetWorker } from '@/hooks/user/worker/useGetWorker';
import { NotFoundPage } from '@/pages/dashboard/errors/NotFoundPage';

// /empresa/trabajadores/:workerId/registros?desde=&hasta=
export const WorkerRecordsPage = () => {
  const { workerId } = useParams();
  const { data: session } = useGetOwnerMe();
  const { data: worker } = useGetWorker({ workerId });

  if (worker === undefined || !session) return <DashboardSkeleton />;
  if (worker === null) return <NotFoundPage embedded />;

  return (
    <WorkerDetailLayout worker={worker}>
      <WorkerRecordsContent workerId={worker.publicId} companyTimeZone={session.company.timeZone} />
    </WorkerDetailLayout>
  );
};
