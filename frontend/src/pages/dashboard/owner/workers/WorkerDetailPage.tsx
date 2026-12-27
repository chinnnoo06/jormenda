import { useParams } from 'react-router';
import { WorkerAccountCard } from '@/components/dashboard/owner/workers/detail/WorkerAccountCard';
import { WorkerDataCard } from '@/components/dashboard/owner/workers/detail/WorkerDataCard';
import { WorkerDetailLayout } from '@/components/dashboard/owner/workers/detail/WorkerDetailLayout';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { useGetWorker } from '@/hooks/user/worker/useGetWorker';
import { NotFoundPage } from '@/pages/dashboard/errors/NotFoundPage';

export const WorkerDetailPage = () => {
  const { workerId } = useParams();
  const { data: worker } = useGetWorker({ workerId });

  if (worker === undefined) return <DashboardSkeleton />;
  if (worker === null) return <NotFoundPage embedded />;

  return (
    <WorkerDetailLayout worker={worker}>
      <PageContent>
        <div className="flex flex-col gap-4 lg:flex-row">
          <WorkerDataCard worker={worker} />
          <WorkerAccountCard worker={worker} />
        </div>
      </PageContent>
    </WorkerDetailLayout>
  );
};
