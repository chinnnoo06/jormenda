import { useEffect } from 'react';
import { useOutletContext } from 'react-router';
import { toast } from 'sonner';
import { useWorker } from '@/hooks/user/worker/useWorker';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { CONDITION, LACTATION_MODALITY, WORKER_ACCOUNT } from '@/utils/data/dashboard/workerLabels';
import { getUploadUrl } from '@/utils/files';
import { formatDateTime, formatLocalDate } from '@/utils/formatDate';
import { getInitials } from '@/utils/dashboard/initials';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { InfoList } from '@/components/dashboard/ui/data-display/InfoList';
import { AvatarField } from '@/components/dashboard/ui/form/AvatarField';

// Foto (se sube o se quita al momento), cuenta y condición vigente.
export const WorkerAccountCard = ({ worker }: { worker: TWorkerForOwner }) => {
  const readOnly = useOutletContext<boolean>();
  const { updateAvatar, deleteAvatar } = useWorker({ workerId: worker.publicId });
  const { currentCondition } = worker;
  const account = WORKER_ACCOUNT[worker.hasAccess ? 'activated' : 'pending'];

  useEffect(() => {
    if (updateAvatar.error) toast.error(updateAvatar.error, { id: 'update-worker-avatar' });
  }, [updateAvatar.error]);

  useEffect(() => {
    if (updateAvatar.success) toast.success(updateAvatar.success, { id: 'update-worker-avatar' });
  }, [updateAvatar.success]);

  useEffect(() => {
    if (deleteAvatar.error) toast.error(deleteAvatar.error, { id: 'delete-worker-avatar' });
  }, [deleteAvatar.error]);

  useEffect(() => {
    if (deleteAvatar.success) toast.success(deleteAvatar.success, { id: 'delete-worker-avatar' });
  }, [deleteAvatar.success]);

  return (
    <Card className="min-w-0 lg:w-3/7" title="Cuenta" description="Su foto y cómo va su acceso a Jormenda.">
      <div className="flex flex-col gap-4">
        <AvatarField
          label="Foto"
          initials={getInitials(worker.fullName)}
          currentUrl={getUploadUrl('workers', worker.avatar)}
          help="JPG, PNG o WebP, hasta 10 MB. Se guarda al elegirla."
          disabled={readOnly}
          uploading={updateAvatar.loading}
          removing={deleteAvatar.loading}
          onSelect={(file) => updateAvatar.handleUpdateAvatar(file)}
          onRemove={() => deleteAvatar.handleDeleteAvatar()}
        />
        <InfoList
          layout="stacked"
          items={[
            {
              label: 'Acceso',
              value: <Badge tone={account.tone}>{account.label}</Badge>,
            },
            { label: 'Último acceso', value: worker.lastAccessAt ? formatDateTime(worker.lastAccessAt) : 'Todavía no entra' },
            {
              label: 'Condición vigente',
              value: currentCondition
                ? `${CONDITION[currentCondition.type]}${currentCondition.modality ? ` (${LACTATION_MODALITY[currentCondition.modality].toLowerCase()})` : ''} desde el ${formatLocalDate(currentCondition.startDate)}`
                : 'Ninguna',
            },
          ]}
        />
      </div>
    </Card>
  );
};
