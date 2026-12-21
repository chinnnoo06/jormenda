import { z } from 'zod';
import { OwnerCompanySessionSchema } from '../../company/company.schemas';

// GET /auth/owner/me
export const OwnerSessionSchema = z.object({
  fullName: z.string(),
  email: z.string(),
  avatar: z.string().nullable(),
  lastAccessAt: z.string().datetime({ offset: true }).nullable(),
  company: OwnerCompanySessionSchema,
  pendingLegal: z.boolean(),
});

export type TOwnerSession = z.infer<typeof OwnerSessionSchema>;
