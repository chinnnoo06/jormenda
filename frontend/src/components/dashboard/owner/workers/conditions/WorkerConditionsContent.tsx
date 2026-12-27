import { useGetWorkerConditions } from '@/hooks/user/worker/condition/useGetWorkerConditions';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { LACTATION_OWNER_HELP } from '@/utils/data/dashboard/warningTexts';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { ConditionsHistory } from './ConditionsHistory';
import { CreateConditionButton } from './create/CreateConditionButton';
import { EndConditionButton } from './end/EndConditionButton';
import { UpdateConditionButton } from './update/UpdateConditionButton';

// Historial de embarazo y lactancia. Se puede registrar también un periodo pasado y con el trabajador de baja
// (es historial que usan los cálculos); corregir y terminar actúan sobre la vigente.
export const WorkerConditionsContent = ({ worker }: { worker: TWorkerForOwner }) => {
  const { data } = useGetWorkerConditions({ workerId: worker.publicId });
  const { publicId, currentCondition } = worker;

  return (
    <PageContent>
      <Notice tone="neutral" title="Pausas de lactancia">{LACTATION_OWNER_HELP}</Notice>
      <Card
        title="Periodos"
        description="Dato sensible: solo lo ves tú. Sirve para los avisos de horas extra y trabajo nocturno."
        flush={!!data && data.conditions.length > 0}
        action={
          <div className="flex flex-wrap gap-2">
            {currentCondition && <UpdateConditionButton workerId={publicId} condition={currentCondition} />}
            {currentCondition && <EndConditionButton workerId={publicId} condition={currentCondition} />}
            <CreateConditionButton workerId={publicId} />
          </div>
        }
      >
        {data === undefined ? (
          <TableSkeleton toolbar={false} rows={2} columns={5} />
        ) : data.conditions.length === 0 ? (
          <EmptyState title="Sin periodos registrados">Si la trabajadora está embarazada o en lactancia, regístralo para recibir sus avisos.</EmptyState>
        ) : (
          <ConditionsHistory conditions={data.conditions} />
        )}
      </Card>
    </PageContent>
  );
};
