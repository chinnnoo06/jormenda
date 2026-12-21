import { HiOutlineNoSymbol } from 'react-icons/hi2';
import type { TInvitation } from '@/schemas/company/invitation/invitation.schemas';
import { ActionButton } from '../../../ui/buttons/ActionButton';
import { ModalTrigger } from '../../../ui/modal/ModalTrigger';
import { RevokeInvitationModal } from './RevokeInvitationModal';

type TRevokeInvitationButtonProps = {
  invitation: TInvitation;
};

export const RevokeInvitationButton = ({ invitation }: TRevokeInvitationButtonProps) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton variant="danger" onClick={openModal}>
        <HiOutlineNoSymbol aria-hidden />
        Revocar
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <RevokeInvitationModal invitation={invitation} open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
