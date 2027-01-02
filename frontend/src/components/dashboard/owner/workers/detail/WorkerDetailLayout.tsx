import type { ReactNode } from 'react';
import { useLocation, useNavigate, useOutletContext } from 'react-router';
import { HiOutlineArrowDownTray, HiOutlineCalendarDays, HiOutlineClipboardDocumentList, HiOutlineClock, HiOutlineHeart, HiOutlineIdentification } from 'react-icons/hi2';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Avatar } from '@/components/dashboard/ui/data-display/Avatar';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { SegmentedControl } from '@/components/dashboard/ui/navigation/SegmentedControl';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { CONDITION, MINOR_TAG, WORKER_ACCOUNT, WORKER_STATUS } from '@/utils/data/dashboard/workerLabels';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/dashboard/initials';
import { PlanLimitNotice } from '../PlanLimitNotice';
import { DeactivateWorkerButton } from './deactivate/DeactivateWorkerButton';
import { EditWorkerButton } from './edit/EditWorkerButton';
import { ReactivateWorkerButton } from './reactivate/ReactivateWorkerButton';
import { ResetAccessButton } from './reset-access/ResetAccessButton';

// Cada pestaña es una ruta del detalle: la activa sale de la URL.
const TABS = [
  { value: '', label: 'Datos', icon: HiOutlineIdentification },
  { value: '/semana', label: 'Semana', icon: HiOutlineCalendarDays },
  { value: '/registros', label: 'Registros', icon: HiOutlineClock },
  { value: '/incidencias', label: 'Incidencias', icon: HiOutlineClipboardDocumentList },
  { value: '/condiciones', label: 'Embarazo y lactancia', icon: HiOutlineHeart },
];

type TWorkerDetailLayoutProps = {
  worker: TWorkerForOwner;
  children: ReactNode;
};

export const WorkerDetailLayout = ({ worker, children }: TWorkerDetailLayoutProps) => {
  const readOnly = useOutletContext<boolean>();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const baseUrl = `/empresa/trabajadores/${worker.publicId}`;
  const currentTab = TABS.find((tab) => tab.value && pathname === `${baseUrl}${tab.value}`)?.value ?? '';

  return (
    <>
      <PageHeading
        back={{ href: '/empresa/trabajadores', label: 'Trabajadores' }}
        leading={<Avatar initials={getInitials(worker.fullName)} src={getUploadUrl('workers', worker.avatar)} alt={worker.fullName} size="lg" />}
        title={worker.fullName}
        description={
          <span className="flex flex-wrap items-center gap-2">
            {[worker.position, worker.employeeNumber && `No. ${worker.employeeNumber}`].filter(Boolean).join(' · ')}
            {!worker.isActive && <Badge tone={WORKER_STATUS.inactive.tone}>{WORKER_STATUS.inactive.label}</Badge>}
            {worker.isActive && !worker.hasAccess && <Badge tone={WORKER_ACCOUNT.pending.tone}>{WORKER_ACCOUNT.pending.label}</Badge>}
            {worker.isMinor && <Badge tone={MINOR_TAG.tone}>{MINOR_TAG.label}</Badge>}
            {worker.currentCondition && <Badge tone="primary">{CONDITION[worker.currentCondition.type]}</Badge>}
          </span>
        }
        actions={
          <>
            <LinkButton variant="outline" href={`/empresa/reportes?trabajador=${worker.publicId}`}>
              <HiOutlineArrowDownTray />
              Descargar reporte
            </LinkButton>
            {worker.isActive ? (
              <>
                <EditWorkerButton worker={worker} />
                <ResetAccessButton worker={worker} />
                <DeactivateWorkerButton worker={worker} />
              </>
            ) : (
              <ReactivateWorkerButton worker={worker} />
            )}
          </>
        }
      />
      {!worker.isActive && <PlanLimitNotice readOnly={readOnly} />}
      <SegmentedControl label="Secciones del trabajador" value={currentTab} options={TABS} onChange={(value) => navigate(`${baseUrl}${value}`)} />
      {children}
    </>
  );
};
