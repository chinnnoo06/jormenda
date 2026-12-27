import { useParams } from 'react-router';
import { WorkerDetailLayout } from '@/components/dashboard/owner/workers/detail/WorkerDetailLayout';
import { WorkerIncidentsContent } from '@/components/dashboard/owner/workers/incidents/WorkerIncidentsContent';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import { useGetWorker } from '@/hooks/user/worker/useGetWorker';
import { NotFoundPage } from '@/pages/dashboard/errors/NotFoundPage';

// /empresa/trabajadores/:workerId/incidencias?anio=
export const WorkerIncidentsPage = () => {
  const { workerId } = useParams();
  const { data: session } = useGetOwnerMe();
  const { data: worker } = useGetWorker({ workerId });

  if (worker === undefined || !session) return <DashboardSkeleton />;
  if (worker === null) return <NotFoundPage embedded />;

  return (
    <WorkerDetailLayout worker={worker}>
      <WorkerIncidentsContent worker={worker} companyTimeZone={session.company.timeZone} />
    </WorkerDetailLayout>
  );
};
