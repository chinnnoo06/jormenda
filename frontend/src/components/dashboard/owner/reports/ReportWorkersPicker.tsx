import { HiOutlineUserGroup, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useActiveWorkers } from '@/hooks/user/worker/useActiveWorkers';
import { MAX_WORKERS_PER_REPORT } from '@/schemas/workday/report/report.form.schemas';
import { isAccountStateError, isNoSessionError } from '@/services/api';
import type { TReportWorker } from '@/types/dashboard/report';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FOCUS_RING } from '../../ui/styles';
import { HelpText } from '../../ui/form/HelpText';
import { SpanError } from '../../ui/form/SpanError';
import { ReportWorkerSearch } from './ReportWorkerSearch';

type TReportWorkersPickerProps = {
  workers: TReportWorker[];
  onChange: (workers: TReportWorker[]) => void;
  error?: string;
};

// Los elegidos viven en el formulario, así que no se pierden al cambiar la búsqueda.
export const ReportWorkersPicker = ({ workers, onChange, error }: TReportWorkersPickerProps) => {
  const { handleLoadActiveWorkers, loading } = useActiveWorkers();
  const selectedIds = workers.map((worker) => worker.publicId);

  const toggle = (worker: TReportWorker) =>
    onChange(selectedIds.includes(worker.publicId) ? workers.filter((item) => item.publicId !== worker.publicId) : [...workers, worker]);

  // Suma a todos los activos sin quitar a los que ya estaban (p. ej. uno de baja).
  const addActive = () =>
    handleLoadActiveWorkers(undefined, {
      onSuccess: (active) => {
        const missing = active.filter((worker) => !selectedIds.includes(worker.publicId));
        onChange([...workers, ...missing.map(({ publicId, fullName, avatar }) => ({ publicId, fullName, avatar }))]);
      },
      onError: (loadError) => {
        if (isNoSessionError(loadError) || isAccountStateError(loadError)) return;
        toast.error('No pudimos traer a los activos. Intenta de nuevo.', { id: 'load-active-workers' });
      },
    });

  return (
    <div role="group" aria-labelledby="workers-report-workers" className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span id="workers-report-workers" className="text-xs leading-none font-medium text-main lg:text-sm">
          Trabajadores <span className="font-normal text-secondary">({workers.length} elegidos)</span>
        </span>
        <div className="flex flex-wrap gap-2">
          <ActionButton variant="ghost" disabled={!workers.length} onClick={() => onChange([])}>
            <HiOutlineXMark aria-hidden />
            Quitar todos
          </ActionButton>
          <ActionButton variant="outline" loading={loading} onClick={addActive}>
            <HiOutlineUserGroup aria-hidden />
            Todos los activos
          </ActionButton>
        </div>
      </div>
      {workers.length > 0 && (
        <ul className="scrollbar-thin flex max-h-40 flex-wrap gap-2 overflow-y-auto">
          {workers.map((worker) => (
            <li key={worker.publicId}>
              <button
                type="button"
                onClick={() => toggle(worker)}
                aria-label={`Quitar a ${worker.fullName}`}
                className={`flex h-8 cursor-pointer items-center gap-1 rounded-xl border border-line bg-surface px-2 text-xs text-main transition-colors duration-300 hover:bg-card lg:text-sm ${FOCUS_RING}`}
              >
                {worker.fullName}
                <HiOutlineXMark aria-hidden className="size-4 text-secondary lg:size-4.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <ReportWorkerSearch selectedIds={selectedIds} onSelect={toggle} multiple invalid={!!error} />
      {error ? (
        <SpanError message={error} />
      ) : (
        <HelpText>Hasta {MAX_WORKERS_PER_REPORT} trabajadores. Todos van en un solo archivo, con el nombre de cada uno en sus filas.</HelpText>
      )}
    </div>
  );
};
