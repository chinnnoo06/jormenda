import { useOutletContext, useParams } from 'react-router';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { WorkerDataCard } from '@/components/dashboard/owner/worker-detail/WorkerDataCard';
import { WorkerDetailShell } from '@/components/dashboard/owner/worker-detail/WorkerDetailShell';
import { WorkerStatusCard } from '@/components/dashboard/owner/worker-detail/WorkerStatusCard';
import type { TOwnerOutletContext } from '@/types/layout';
import { WORKERS } from '@/utils/data/workers';
import { NotFoundPage } from '../NotFoundPage';

type TWorkerDetailPageProps = {
  /** /editar: abre el diálogo de edición sobre el detalle. */
  editing?: boolean;
};

// /empresa/trabajadores/:workerId
export const WorkerDetailPage = ({ editing = false }: TWorkerDetailPageProps) => {
  const { workerId } = useParams();
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const worker = WORKERS.find((item) => item.id === workerId);

  if (!worker) return <NotFoundPage embedded />;

  return (
    <WorkerDetailShell worker={worker} editing={editing}>
      <PageContent className="lg:flex-row lg:items-start">
        <div className="min-w-0 lg:flex-8">
          <WorkerDataCard worker={worker} />
        </div>
        <div className="min-w-0 lg:flex-5">
          <WorkerStatusCard worker={worker} readOnly={readOnly} />
        </div>
      </PageContent>
    </WorkerDetailShell>
  );
};
