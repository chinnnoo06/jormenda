import type { TWorkerTodayWarning } from '@/schemas/workday/time-record/time-record.response.schemas';
import { WarningsLegend } from '@/components/dashboard/legal/WarningsLegend';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';

// Todos los avisos del día de la plantilla, con el nombre de quién (los críticos primero, como los ordena el backend),
// con scroll propio.
export const TodayWarningsCard = ({ warnings }: { warnings: TWorkerTodayWarning[] }) => (
  <Card className="min-w-0 lg:w-4/7" title="Avisos de hoy" description="Lo que conviene revisar antes de que se convierta en un problema." footer={<WarningsLegend />} flush={warnings.length > 0}>
    {warnings.length ? (
      <ul className="scrollbar-thin flex max-h-96 flex-col divide-y divide-line overflow-y-auto">
        {warnings.map((warning, index) => (
          <li key={`${warning.worker.publicId}-${warning.key}-${index}`} className="flex gap-4 px-4 py-4 lg:px-6">
            <span className="mt-2 size-2 shrink-0 rounded-full bg-warning" aria-hidden />
            <div className="flex min-w-0 flex-col gap-1 text-xs lg:text-sm">
              <p className="font-medium">{warning.worker.fullName}</p>
              <p>{warning.message}</p>
              {warning.legalSource && <p className="text-secondary">{warning.legalSource}</p>}
            </div>
          </li>
        ))}
      </ul>
    ) : (
      <EmptyState title="Sin avisos">Nadie se acerca hoy a sus límites.</EmptyState>
    )}
  </Card>
);
