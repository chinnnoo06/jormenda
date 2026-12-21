import { useState, type ReactNode } from 'react';
import { useNavigate, useOutletContext } from 'react-router';
import { Link2, RotateCcw, UserMinus, UserPen } from 'lucide-react';
import { toast } from 'sonner';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { Avatar } from '@/components/dashboard/ui/data-display/Avatar';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ActivationLinkModal } from '@/components/dashboard/workers/ActivationLinkModal';
import { DeactivateWorkerModal } from '@/components/dashboard/workers/DeactivateWorkerModal';
import { WorkerModal } from '@/components/dashboard/workers/WorkerModal';
import { WorkerTabs } from '@/components/dashboard/workers/WorkerTabs';
import { WorkerTags } from '@/components/dashboard/workers/WorkerTags';
import type { TOwnerOutletContext } from '@/types/layout';
import type { TWorker } from '@/types/worker';

type TWorkerDetailShellProps = {
  worker: TWorker;
  /** La ruta …/editar abre el diálogo de edición sobre el detalle. */
  editing?: boolean;
  children: ReactNode;
};

// Encabezado y pestañas compartidos por las páginas del detalle de un trabajador.
export const WorkerDetailShell = ({ worker, editing = false, children }: TWorkerDetailShellProps) => {
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const navigate = useNavigate();
  const [resetOpen, setResetOpen] = useState(false);
  const [deactivateOpen, setDeactivateOpen] = useState(false);
  const isActive = worker.status === 'active';
  const detailUrl = `/empresa/trabajadores/${worker.id}`;

  return (
    <>
      <PageHeading
        back={{ href: '/empresa/trabajadores', label: 'Trabajadores' }}
        leading={<Avatar initials={worker.initials} size="lg" />}
        title={worker.name}
        description={
          <span className="mt-1 flex flex-wrap items-center gap-2">
            {worker.position} · No. {worker.employeeNumber}
            <WorkerTags worker={worker} />
          </span>
        }
        actions={
          isActive ? (
            <>
              <ActionButton variant="outline" disabled={readOnly} onClick={() => navigate(`${detailUrl}/editar`)}>
                <UserPen aria-hidden />
                Editar
              </ActionButton>
              <ActionButton variant="outline" disabled={readOnly} onClick={() => setResetOpen(true)}>
                <Link2 aria-hidden />
                Restablecer acceso
              </ActionButton>
              <ActionButton variant="ghost" disabled={readOnly} onClick={() => setDeactivateOpen(true)}>
                <UserMinus aria-hidden />
                Dar de baja
              </ActionButton>
            </>
          ) : (
            <ActionButton disabled={readOnly} onClick={() => toast.success(`${worker.name} está activo otra vez`)}>
              <RotateCcw aria-hidden />
              Reactivar
            </ActionButton>
          )
        }
      />
      <div className="pt-6">
        <WorkerTabs workerId={worker.id} />
      </div>
      {children}
      <WorkerModal open={editing} onOpenChange={(open) => !open && navigate(detailUrl)} worker={worker} readOnly={readOnly} />
      <ActivationLinkModal open={resetOpen} onClose={() => setResetOpen(false)} title="Enlace nuevo de acceso" workerName={worker.name} />
      <DeactivateWorkerModal worker={deactivateOpen ? worker : null} onClose={() => setDeactivateOpen(false)} />
    </>
  );
};
