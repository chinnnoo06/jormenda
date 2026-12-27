import { z } from 'zod';

// Igual que WorkerConditionType y LactationModality del backend.
export const WORKER_CONDITION_TYPES = ['pregnancy', 'lactation'] as const;
export const LACTATION_MODALITIES = ['two_breaks', 'reduced_hour'] as const;

// Fechas locales sin hora. La modalidad solo existe en la lactancia.
export const WorkerConditionSchema = z.object({
  type: z.enum(WORKER_CONDITION_TYPES),
  modality: z.enum(LACTATION_MODALITIES).nullable(),
  startDate: z.string(),
  endDate: z.string().nullable(),
});

export type TWorkerConditionType = (typeof WORKER_CONDITION_TYPES)[number];
export type TLactationModality = (typeof LACTATION_MODALITIES)[number];
export type TWorkerCondition = z.infer<typeof WorkerConditionSchema>;
