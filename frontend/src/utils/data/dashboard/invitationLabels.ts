import type { TInvitationStatus } from '@/schemas/company/invitation/invitation.schemas';
import type { TBadgeLabel } from '@/types/dashboard/badge';

export const INVITATION_LABEL: Record<TInvitationStatus, TBadgeLabel> = {
  pending: { label: 'Vigente', tone: 'active' },
  used: { label: 'Usada', tone: 'muted' },
  expired: { label: 'Vencida', tone: 'alert' },
  revoked: { label: 'Revocada', tone: 'muted' },
};
