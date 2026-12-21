import { z } from 'zod';
import { AdminSchema } from '../../user/admin/admin.schemas';

export const INVITATION_STATUSES = ['pending', 'used', 'revoked', 'expired'] as const;
export const INVITATION_TYPES = ['new_company', 'additional_owner'] as const;

export const InvitationStatusSchema = z.enum(INVITATION_STATUSES);

export const InvitationSchema = z.object({
  id: z.number().nonnegative(),
  type: z.enum(INVITATION_TYPES),
  recipientNote: z.string().nullable(),
  expiresAt: z.string().datetime({ offset: true }),
  usedAt: z.string().datetime({ offset: true }).nullable(),
  revokedAt: z.string().datetime({ offset: true }).nullable(),
  createdAt: z.string().datetime({ offset: true }),
  status: InvitationStatusSchema,
  // La empresa que la usó (null mientras no se use)
  company: z
    .object({
      id: z.number().nonnegative(),
      legalName: z.string(),
      tradeName: z.string().nullable(),
      logo: z.string().nullable(),
    })
    .nullable(),
  createdBy: AdminSchema,
});

export type TInvitationStatus = z.infer<typeof InvitationStatusSchema>;
export type TInvitation = z.infer<typeof InvitationSchema>;
