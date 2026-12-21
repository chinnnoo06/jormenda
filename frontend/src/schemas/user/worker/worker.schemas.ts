import { z } from 'zod';
import { WorkerCompanySessionSchema } from '../../company/company.schemas';

// GET /auth/worker/me
export const WorkerSessionSchema = z.object({
  publicId: z.string(),
  fullName: z.string(),
  username: z.string(),
  avatar: z.string().nullable(),
  lastAccessAt: z.string().datetime({ offset: true }).nullable(),
  company: WorkerCompanySessionSchema,
  pendingLegal: z.boolean(),
});

export type TWorkerSession = z.infer<typeof WorkerSessionSchema>;
