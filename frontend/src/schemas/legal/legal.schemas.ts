import { z } from 'zod';

export const OwnerLegalAcceptancesSchema = z.object({
  terms: z.object({ version: z.string(), acceptedAt: z.string().datetime({ offset: true }) }),
  privacyNotice: z.object({ version: z.string(), acceptedAt: z.string().datetime({ offset: true }) }),
});

export const WorkerLegalAcceptancesSchema = z.object({
  privacyNotice: z.object({ version: z.string(), acceptedAt: z.string().datetime({ offset: true }) }),
});

export type TOwnerLegalAcceptances = z.infer<typeof OwnerLegalAcceptancesSchema>;
export type TWorkerLegalAcceptances = z.infer<typeof WorkerLegalAcceptancesSchema>;
