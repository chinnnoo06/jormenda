import { useSearchParams } from 'react-router';
import { useGetWorkerRecords } from '@/hooks/workday/time-record/useGetWorkerRecords';
import { RecordsRangeFormSchema } from '@/schemas/workday/time-record/time-record.form.schemas';
import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { cn } from '@/utils/cn';
import { todayIn } from '@/utils/formatDate';
import { addDays } from '@/utils/dashboard/weekStart';
import { RecordsDayCard } from '@/components/dashboard/punches/RecordsDayCard';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { RecordsDaySkeleton } from '@/components/dashboard/ui/skeletons/RecordsDaySkeleton';
import { AddRecordButton } from './add-record/AddRecordButton';
import { AddWorkdayButton } from './add-workday/AddWorkdayButton';
import { ChangeTimeButton } from './change-time/ChangeTimeButton';
import { RecordHistoryButton } from './history/RecordHistoryButton';
import { RecordsFilter } from '@/components/dashboard/punches/RecordsFilter';
import { VoidWorkdayButton } from './void-workday/VoidWorkdayButton';

type TWorkerRecordsContentProps = {
  workerId: string;
  companyTimeZone: string;
};

// Las marcas de un rango de fechas (?desde=&hasta=) con las correcciones directas del dueño.
// Anular es de toda la jornada (desde su entrada): va en el pie del día, una por jornada.
const entriesOf = (records: TTimeRecord[]) => records.filter((record) => record.type === 'clock_in' && !record.isVoided);

export const WorkerRecordsContent = ({ workerId, companyTimeZone }: TWorkerRecordsContentProps) => {
  const [params, setParams] = useSearchParams();

  // Sin fechas en la URL, o con un rango que el backend rechazaría: los últimos 7 días, en la fecha de la empresa.
  const today = todayIn(companyTimeZone);
  const fromUrl = RecordsRangeFormSchema.safeParse({ from: params.get('desde') ?? '', to: params.get('hasta') ?? '' });
  const { from, to } = fromUrl.success ? fromUrl.data : { from: addDays(today, -6), to: today };

  const { data, isPlaceholderData } = useGetWorkerRecords({ workerId, from, to });

  return (
    <PageContent>
      <RecordsFilter
        from={from}
        to={to}
        onChange={(range) => setParams({ desde: range.from, hasta: range.to })}
        actions={<AddWorkdayButton workerId={workerId} companyTimeZone={companyTimeZone} />}
      />

      {data === undefined ? (
        <RecordsDaySkeleton />
      ) : data.days.length === 0 ? (
        <Card>
          <EmptyState title="Sin marcas en estas fechas">Si olvidó marcar un día completo, agrégalo con «Agregar jornada completa».</EmptyState>
        </Card>
      ) : (
        <div className={cn('grid gap-4 transition-opacity duration-300 lg:grid-cols-2', isPlaceholderData && 'opacity-60')}>
          {data.days.map((day) => (
            <RecordsDayCard
              key={day.localDate}
              day={day}
              companyTimeZone={companyTimeZone}
              renderRecordActions={(record) => (
                <>
                  {record.status === 'needs_review' && record.type === 'clock_out' && <ChangeTimeButton workerId={workerId} record={record} confirmDate={day.localDate} />}
                  {record.isCorrected && <RecordHistoryButton record={record} companyTimeZone={companyTimeZone} />}
                  <ChangeTimeButton workerId={workerId} record={record} />
                </>
              )}
              footer={
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <AddRecordButton workerId={workerId} localDate={day.localDate} timeZone={day.records[0].timeZone} />
                  {entriesOf(day.records).map((entry, _, entries) => (
                    <VoidWorkdayButton key={entry.id} workerId={workerId} record={entry} companyTimeZone={companyTimeZone} withTime={entries.length > 1} />
                  ))}
                </div>
              }
            />
          ))}
        </div>
      )}
    </PageContent>
  );
};
