import type { TIncidentForOwner } from '@/schemas/workday/incident/incident.schemas';
import { formatLocalDate } from '@/utils/formatDate';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { VoidIncidentForm } from './VoidIncidentForm';

type TVoidIncidentModalProps = {
  workerId: string;
  incident: TIncidentForOwner;
  open: boolean;
  onClose: () => void;
};

export const VoidIncidentModal = ({ workerId, incident, open, onClose }: TVoidIncidentModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Anular la incidencia"
    description={`${incident.incidentType.name}, del ${formatLocalDate(incident.startDate)} al ${formatLocalDate(incident.endDate)}. Se sigue viendo como anulada y el trabajador recibe un aviso. No se puede deshacer.`}
  >
    <VoidIncidentForm workerId={workerId} incidentId={incident.publicId} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
