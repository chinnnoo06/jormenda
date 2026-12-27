import { useEffect } from 'react';
import { toast } from 'sonner';
import { useInvitation } from '@/hooks/company/invitation/useInvitation';
import type { TInvitation } from '@/schemas/company/invitation/invitation.schemas';
import { ConfirmModal } from '../../../ui/modal/ConfirmModal';

type TRevokeInvitationModalProps = {
  invitation: TInvitation;
  open: boolean;
  onClose: () => void;
};

export const RevokeInvitationModal = ({ invitation, open, onClose }: TRevokeInvitationModalProps) => {
  const { revokeInvitation } = useInvitation();

  useEffect(() => {
    if (revokeInvitation.error) {
      toast.error(revokeInvitation.error, { id: `revoke-invitation-${invitation.id}` });
      onClose();
    }
    if (revokeInvitation.success) {
      toast.success(revokeInvitation.success, { id: `revoke-invitation-${invitation.id}` });
      onClose();
    }
  }, [revokeInvitation.error, revokeInvitation.success, invitation.id, onClose]);

  return (
    <ConfirmModal
      open={open}
      onOpenChange={(value) => !value && onClose()}
      title="¿Revocar la invitación?"
      desc={`El enlace${invitation.recipientNote ? ` para «${invitation.recipientNote}»` : ''} dejará de servir para registrarse. No se puede deshacer: si hace falta, genera otra.`}
      confirmText={revokeInvitation.loading ? 'Revocando…' : 'Revocar'}
      destructive
      disabled={revokeInvitation.loading}
      handleConfirm={() => revokeInvitation.handleRevokeInvitation(invitation.id)}
    />
  );
};
