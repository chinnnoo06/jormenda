import { useOutletContext } from 'react-router';
import { WarningsLegend } from '@/components/dashboard/legal/WarningsLegend';
import { RecordsDayCard } from '@/components/dashboard/punches/RecordsDayCard';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { WarningMessages } from '@/components/dashboard/warnings/WarningMessages';
import { TodayClockCard } from '@/components/dashboard/worker/home/TodayClockCard';
import { TodayLimitsCard } from '@/components/dashboard/worker/home/TodayLimitsCard';
import { OfflineUnavailable } from '@/components/dashboard/worker/offline/OfflineUnavailable';
import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';
import { useGetToday } from '@/hooks/workday/time-record/useGetToday';
import { formatLocalDateLong } from '@/utils/formatDate';

// /trabajador. Con el servicio vencido (readOnly) consulta, pero no marca.
export const WorkerHomePage = () => {
  const readOnly = useOutletContext<boolean>();
  const { data: session } = useGetWorkerMe();
  const { data: today, fetchStatus } = useGetToday();

  if (session && !today && fetchStatus === 'paused') {
    return (
      <>
        <PageHeading title={`Hola, ${session.fullName.split(' ')[0]}`} description="Aquí marcas tu entrada, tus descansos y tu salida." />
        <PageContent>
          <OfflineUnavailable />
        </PageContent>
      </>
    );
  }
  if (!session || !today) return <DashboardSkeleton />;

  const firstName = session.fullName.split(' ')[0];
  const date = formatLocalDateLong(today.localDate);

  return (
    <>
      <PageHeading title={`Hola, ${firstName}`} description={`${date.charAt(0).toUpperCase()}${date.slice(1)}. Aquí marcas tu entrada, tus descansos y tu salida.`} />
      <PageContent>
        {/* Dos columnas que se apilan cada una por su cuenta: la jornada y sus marcas; sus límites y sus avisos. */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
          <div className="flex min-w-0 flex-col gap-4 lg:w-4/7">
            <TodayClockCard today={today} companyTimeZone={session.company.timeZone} readOnly={readOnly} />
            {today.records.length > 0 ? (
              <RecordsDayCard title="Tus marcas de hoy" day={{ localDate: today.localDate, records: today.records }} companyTimeZone={session.company.timeZone} />
            ) : (
              <Card title="Tus marcas de hoy">
                <p className="text-xs text-secondary lg:text-sm">Todavía no tienes marcas hoy.</p>
              </Card>
            )}
          </div>
          <div className="flex min-w-0 flex-col gap-4 lg:w-3/7">
            <TodayLimitsCard today={today} />
            <Card title="Tus avisos" footer={<WarningsLegend />} flush={today.warnings.length > 0}>
              {today.warnings.length > 0 ? <WarningMessages warnings={today.warnings} /> : <p className="text-xs text-secondary lg:text-sm">Sin avisos por ahora.</p>}
            </Card>
          </div>
        </div>
      </PageContent>
    </>
  );
};
