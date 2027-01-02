import { useSearchParams } from 'react-router';
import { RecordsDayCard } from '@/components/dashboard/punches/RecordsDayCard';
import { RecordsFilter } from '@/components/dashboard/punches/RecordsFilter';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { RequestAddRecordButton } from '@/components/dashboard/worker/records/add-record/RequestAddRecordButton';
import { RequestAddWorkdayButton } from '@/components/dashboard/worker/records/add-workday/RequestAddWorkdayButton';
import { RequestChangeTimeButton } from '@/components/dashboard/worker/records/change-time/RequestChangeTimeButton';
import { MyIncidentsCard } from '@/components/dashboard/worker/records/MyIncidentsCard';
import { MyRecordHistoryButton } from '@/components/dashboard/worker/records/history/MyRecordHistoryButton';
import { RequestVoidWorkdayButton } from '@/components/dashboard/worker/records/void-workday/RequestVoidWorkdayButton';
import { DownloadMyHistoryButton } from '@/components/dashboard/worker/records/download-history/DownloadMyHistoryButton';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { RecordsDaySkeleton } from '@/components/dashboard/ui/skeletons/RecordsDaySkeleton';
import { OfflineUnavailable } from '@/components/dashboard/worker/offline/OfflineUnavailable';
import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';
import { useGetMyIncidents } from '@/hooks/workday/incident/useGetMyIncidents';
import { useGetMyRecords } from '@/hooks/workday/time-record/useGetMyRecords';
import { RecordsRangeFormSchema } from '@/schemas/workday/time-record/time-record.form.schemas';
import { cn } from '@/utils/cn';
import { TIME_RECORD_FLAG } from '@/utils/data/dashboard/punchLabels';
import { todayIn } from '@/utils/formatDate';
import { addDays } from '@/utils/dashboard/weekStart';

// Días que abre por omisión: los mismos que tiene para pedir una corrección.
const DEFAULT_RANGE_DAYS = 15;

type TWorkerHistoryContentProps = {
  companyTimeZone: string;
  from: string;
  to: string;
};

// Las marcas del rango que eligió la página.
const WorkerHistoryContent = ({ companyTimeZone, from, to }: TWorkerHistoryContentProps) => {
  const [, setParams] = useSearchParams();

  const { data, isPlaceholderData, fetchStatus } = useGetMyRecords({ from, to });
  const { data: incidentsData } = useGetMyIncidents({ from, to });
  const incidents = incidentsData?.incidents ?? [];
  // Marcas con una solicitud de cambio pendiente: en vez del botón, la etiqueta (el backend rechazaría otra).
  const pendingIds = new Set(data?.days.flatMap((day) => day.records.filter((record) => record.hasPendingRequest).map((record) => record.id)));

  return (
    <PageContent>
      <RecordsFilter
        from={from}
        to={to}
        onChange={(range) => setParams({ desde: range.from, hasta: range.to })}
        actions={data && <RequestAddWorkdayButton companyTimeZone={companyTimeZone} minDate={data.correctionRequestFrom} />}
      />

      {incidents.length > 0 && <MyIncidentsCard incidents={incidents} />}

      {fetchStatus === 'paused' && (data === undefined || isPlaceholderData) ? (
        <OfflineUnavailable />
      ) : data === undefined ? (
        <RecordsDaySkeleton />
      ) : data.days.length === 0 ? (
        <Card>
          <EmptyState title="Sin marcas en estas fechas">Si olvidaste marcar un día completo, pídelo con «Solicitar jornada completa».</EmptyState>
        </Card>
      ) : (
        <div className={cn('grid gap-4 transition-opacity duration-300 lg:grid-cols-2', isPlaceholderData && 'opacity-60')}>
          {data.days.map((day) => {
            // Igual que el backend: solo se piden correcciones de los últimos N días (la fecha la calcula él).
            const canRequest = day.localDate >= data.correctionRequestFrom;
            // Anular es de toda la jornada (desde su entrada): va en el pie, una por jornada del día.
            const entries = day.records.filter((record) => record.type === 'clock_in' && !record.isVoided);
            return (
              <RecordsDayCard
                key={day.localDate}
                day={day}
                companyTimeZone={companyTimeZone}
                renderRecordActions={(record) => (
                  <>
                    {record.isCorrected && <MyRecordHistoryButton record={record} companyTimeZone={companyTimeZone} />}
                    {pendingIds.has(record.id) ? (
                      <Badge tone={TIME_RECORD_FLAG.pendingRequest.tone}>{TIME_RECORD_FLAG.pendingRequest.label}</Badge>
                    ) : (
                      canRequest && <RequestChangeTimeButton record={record} />
                    )}
                  </>
                )}
                footer={
                  canRequest ? (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <RequestAddRecordButton localDate={day.localDate} timeZone={day.records[0].timeZone} />
                      {entries.map((entry) => (
                        <RequestVoidWorkdayButton key={entry.id} record={entry} companyTimeZone={companyTimeZone} withTime={entries.length > 1} />
                      ))}
                    </div>
                  ) : (
                    `Ya pasaron los ${data.correctionRequestDays} días para pedir una corrección de este día. Si algo está mal, habla con tu patrón.`
                  )
                }
              />
            );
          })}
        </div>
      )}
    </PageContent>
  );
};

// /trabajador/historial?desde=&hasta=: sus marcas día por día, incluidas las anuladas y las corregidas.
export const WorkerHistoryPage = () => {
  const { data: session } = useGetWorkerMe();
  const [params] = useSearchParams();

  if (!session) return <DashboardSkeleton />;

  // Sin fechas en la URL, o con un rango que el backend rechazaría: los últimos 15 días, en la fecha de su empresa.
  const companyTimeZone = session.company.timeZone;
  const today = todayIn(companyTimeZone);
  const fromUrl = RecordsRangeFormSchema.safeParse({ from: params.get('desde') ?? '', to: params.get('hasta') ?? '' });
  const range = fromUrl.success ? fromUrl.data : { from: addDays(today, -(DEFAULT_RANGE_DAYS - 1)), to: today };

  return (
    <>
      <PageHeading
        title="Historial"
        description="Cada marca que hiciste, día por día. Si algo está mal, solicita una corrección: tu patrón la revisa."
        actions={<DownloadMyHistoryButton defaultRange={range} today={today} />}
      />
      <WorkerHistoryContent companyTimeZone={companyTimeZone} from={range.from} to={range.to} />
    </>
  );
};
