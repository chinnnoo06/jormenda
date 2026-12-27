import { useOutletContext } from 'react-router';
import { HiOutlineNoSymbol } from 'react-icons/hi2';
import type { TIncidentForOwner } from '@/schemas/workday/incident/incident.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { VoidIncidentModal } from './VoidIncidentModal';

type TVoidIncidentButtonProps = {
  workerId: string;
  incident: TIncidentForOwner;
};

export const VoidIncidentButton = ({ workerId, incident }: TVoidIncidentButtonProps) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="danger" disabled={readOnly} onClick={openModal}>
          <HiOutlineNoSymbol aria-hidden />
          Anular
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <VoidIncidentModal workerId={workerId} incident={incident} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
