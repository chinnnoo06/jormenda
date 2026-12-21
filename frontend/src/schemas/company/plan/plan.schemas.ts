import { z } from 'zod';

export const PlanSchema = z.object({
  id: z.number().nonnegative(),
  name: z.string(),
  workerLimit: z.number().nonnegative(),
  monthlyPriceCents: z.number().nonnegative(),
});

export type TPlan = z.infer<typeof PlanSchema>;
