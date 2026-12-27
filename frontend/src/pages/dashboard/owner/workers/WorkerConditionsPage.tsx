import { useParams } from 'react-router';
import { WorkerConditionsContent } from '@/components/dashboard/owner/workers/conditions/WorkerConditionsContent';
import { WorkerDetailLayout } from '@/components/dashboard/owner/workers/detail/WorkerDetailLayout';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { useGetWorker } from '@/hooks/user/worker/useGetWorker';
import { NotFoundPage } from '@/pages/dashboard/errors/NotFoundPage';

// /empresa/trabajadores/:workerId/condiciones
export const WorkerConditionsPage = () => {
  const { workerId } = useParams();
  const { data: worker } = useGetWorker({ workerId });

  if (worker === undefined) return <DashboardSkeleton />;
  if (worker === null) return <NotFoundPage embedded />;

  return (
    <WorkerDetailLayout worker={worker}>
      <WorkerConditionsContent worker={worker} />
    </WorkerDetailLayout>
  );
};
