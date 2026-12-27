import { useParams } from 'react-router';
import { WorkerDetailLayout } from '@/components/dashboard/owner/workers/detail/WorkerDetailLayout';
import { WorkerWeekContent } from '@/components/dashboard/owner/workers/week/WorkerWeekContent';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { useGetWorker } from '@/hooks/user/worker/useGetWorker';
import { NotFoundPage } from '@/pages/dashboard/errors/NotFoundPage';

// /empresa/trabajadores/:workerId/semana?semana=
export const WorkerWeekPage = () => {
  const { workerId } = useParams();
  const { data: worker } = useGetWorker({ workerId });

  if (worker === undefined) return <DashboardSkeleton />;
  if (worker === null) return <NotFoundPage embedded />;

  return (
    <WorkerDetailLayout worker={worker}>
      <WorkerWeekContent workerId={worker.publicId} />
    </WorkerDetailLayout>
  );
};
