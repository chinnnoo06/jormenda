import { z } from 'zod';

export const WorkerActivationCheckResponseSchema = z.object({
  message: z.string(),
  fullName: z.string(),
  username: z.string(),
  companyName: z.string(),
});

export type TWorkerActivationCheckResponse = z.infer<typeof WorkerActivationCheckResponseSchema>;
