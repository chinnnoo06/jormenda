import type { TWarning } from '@/schemas/legal/warning/warning.schemas';
import { formatLocalWeekDay } from '@/utils/formatDate';

// Avisos ya armados por el backend (texto, día y artículo). Siempre en ámbar: son informativos.
export const WarningMessages = ({ warnings }: { warnings: TWarning[] }) => (
  <ul className="scrollbar-thin flex max-h-96 flex-col divide-y divide-line overflow-y-auto">
    {warnings.map((warning, index) => (
      <li key={`${warning.key}-${warning.localDate ?? index}`} className="flex gap-4 px-4 py-4 lg:px-6">
        <span className="mt-2 size-2 shrink-0 rounded-full bg-warning" aria-hidden />
        <div className="flex min-w-0 flex-col gap-1 text-xs lg:text-sm">
          {warning.localDate && <p className="text-secondary">{formatLocalWeekDay(warning.localDate)}</p>}
          <p className={warning.severity === 'critical' ? 'font-medium' : undefined}>{warning.message}</p>
          {warning.legalSource && <p className="text-secondary">{warning.legalSource}</p>}
        </div>
      </li>
    ))}
  </ul>
);
