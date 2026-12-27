import { HiOutlineScale } from 'react-icons/hi2';
import type { TLegalWarning } from '@/schemas/legal/warning/warning.schemas';
import { Badge } from '../../ui/data-display/Badge';

export const LegalNoticeList = ({ warnings }: { warnings: TLegalWarning[] }) => (
  <ul className="divide-y divide-line">
    {warnings.map((warning) => (
      <li key={warning.key} className="flex gap-4 px-4 py-4 lg:px-6">
        <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-line bg-surface text-secondary lg:size-10">
          <HiOutlineScale className="size-4 lg:size-4.5" aria-hidden />
        </span>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-xs lg:text-sm">{warning.description}</p>
          <Badge tone="muted" className="h-auto py-2 whitespace-normal">{warning.legalSource}</Badge>
        </div>
      </li>
    ))}
  </ul>
);
