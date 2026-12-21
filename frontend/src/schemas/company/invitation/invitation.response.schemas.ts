import { z } from 'zod';
import { SuccessResponseSchema } from '../../common/common.response.schemas';
import { InvitationSchema } from './invitation.schemas';

// GET /admin/invitations: una página (cursor = id de la última fila)
export const InvitationsResponseSchema = z.object({
  invitations: z.array(InvitationSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable(),
  totalCount: z.number().nonnegative(),
});

export type TInvitationsResponse = z.infer<typeof InvitationsResponseSchema>;

// POST /admin/invitations: el token solo viaja aquí (el backend guarda su hash).
export const CreateInvitationResponseSchema = SuccessResponseSchema.extend({
  token: z.string(),
});
