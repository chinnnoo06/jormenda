import type { TWorker } from '@/types/worker';
import { Badge } from '../ui/data-display/Badge';
import { CONDITION } from '@/utils/data/dashboard/workerLabels';

type TWorkerTagsProps = {
  worker: TWorker;
};

// Etiquetas de un trabajador: menor de edad, condición vigente, sin activar, de baja.
export const WorkerTags = ({ worker }: TWorkerTagsProps) => (
  <div className="flex flex-wrap gap-1">
    {worker.status === 'inactive' && <Badge tone="muted">De baja</Badge>}
    {worker.age < 18 && <Badge tone="alert">Menor de edad</Badge>}
    {worker.condition && <Badge tone="alert">{CONDITION[worker.condition]}</Badge>}
    {!worker.accountActivated && <Badge tone="muted">Sin activar</Badge>}
  </div>
);
