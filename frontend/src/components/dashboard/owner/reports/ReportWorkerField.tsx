import { HiOutlineXMark } from 'react-icons/hi2';
import type { TReportWorker } from '@/types/dashboard/report';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/dashboard/initials';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Avatar } from '../../ui/data-display/Avatar';
import { SpanError } from '../../ui/form/SpanError';
import { ReportWorkerSearch } from './ReportWorkerSearch';

type TReportWorkerFieldProps = {
  worker: TReportWorker | null;
  onChange: (worker: TReportWorker | null) => void;
  error?: string;
};

// Un trabajador: el buscador hasta elegirlo; después, el elegido con «Quitar» para buscar otro.
export const ReportWorkerField = ({ worker, onChange, error }: TReportWorkerFieldProps) => (
  <div role="group" aria-labelledby="worker-report-worker" className="flex flex-col gap-2">
    <span id="worker-report-worker" className="text-xs leading-none font-medium text-main lg:text-sm">
      Trabajador
    </span>
    {worker ? (
      <div className="flex items-center gap-2 rounded-xl border border-line p-4">
        <Avatar initials={getInitials(worker.fullName)} src={getUploadUrl('workers', worker.avatar)} alt={worker.fullName} />
        <span className="min-w-0 flex-1 truncate text-xs font-medium text-main lg:text-sm">{worker.fullName}</span>
        <ActionButton variant="ghost" onClick={() => onChange(null)}>
          <HiOutlineXMark aria-hidden />
          Quitar
        </ActionButton>
      </div>
    ) : (
      <ReportWorkerSearch selectedIds={[]} onSelect={onChange} invalid={!!error} />
    )}
    <SpanError message={error} />
  </div>
);
