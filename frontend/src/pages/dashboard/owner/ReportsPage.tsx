import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { HiOutlineUser, HiOutlineUsers } from 'react-icons/hi2';
import { BulkReportForm } from '@/components/dashboard/owner/reports/BulkReportForm';
import { SingleReportForm } from '@/components/dashboard/owner/reports/SingleReportForm';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { SegmentedControl } from '@/components/dashboard/ui/navigation/SegmentedControl';
import { CardSkeleton } from '@/components/dashboard/ui/skeletons/CardSkeleton';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import { useGetCompanyForOwner } from '@/hooks/company/useGetCompanyForOwner';
import { useGetWorker } from '@/hooks/user/worker/useGetWorker';
import { todayIn } from '@/utils/formatDate';
import { getLastFinishedWeek } from '@/utils/dashboard/weekStart';

type TReportMode = 'single' | 'bulk';

const MODE_OPTIONS = [
  { value: 'single' as const, label: 'Un trabajador', icon: HiOutlineUser },
  { value: 'bulk' as const, label: 'Varios', icon: HiOutlineUsers },
];

const MODE_CARD = {
  single: { title: 'Reporte de un trabajador', description: 'Su registro de jornada día por día, en PDF, Excel o CSV.' },
  bulk: { title: 'Reporte de varios trabajadores', description: 'El registro de jornada de cada uno en un solo archivo, en Excel o CSV.' },
} as const;

// ?trabajador=<publicId> (desde su detalle) abre el reporte con él ya elegido.
export const ReportsPage = () => {
  const [searchParams] = useSearchParams();
  const workerId = searchParams.get('trabajador') ?? undefined;
  const [mode, setMode] = useState<TReportMode>('single');

  const { data: session } = useGetOwnerMe();
  const { data: company } = useGetCompanyForOwner();
  const { data: initialWorker, isLoading: loadingWorker } = useGetWorker({ workerId });

  const ready = session && company && !loadingWorker;
  const today = session ? todayIn(session.company.timeZone) : '';
  // Por omisión, la última semana terminada: la de la nómina.
  const defaultRange = company ? getLastFinishedWeek(today, company.weekStartDay) : null;

  return (
    <>
      <PageHeading title="Reportes" description="Descarga el registro de jornada, con sus correcciones, impugnaciones e incidencias, para la nómina, el contador o una inspección." />
      <PageContent>
        <SegmentedControl label="Tipo de reporte" value={mode} options={MODE_OPTIONS} onChange={setMode} />
        {ready && defaultRange ? (
          <Card title={MODE_CARD[mode].title} description={MODE_CARD[mode].description}>
            {mode === 'single' ? (
              <SingleReportForm
                key={workerId}
                initialWorker={initialWorker ? { publicId: initialWorker.publicId, fullName: initialWorker.fullName, avatar: initialWorker.avatar } : null}
                defaultRange={defaultRange}
                today={today}
              />
            ) : (
              <BulkReportForm defaultRange={defaultRange} today={today} />
            )}
          </Card>
        ) : (
          <CardSkeleton fields={3} />
        )}
      </PageContent>
    </>
  );
};
