import { z } from 'zod';
import { WorkerConditionSchema } from './condition.schemas';

// GET /workers/:workerId/conditions: de la más reciente a la más antigua, con la vigente marcada.
export const WorkerConditionsResponseSchema = z.object({
  conditions: z.array(WorkerConditionSchema.extend({ isCurrent: z.boolean() })),
});

export type TWorkerConditionsResponse = z.infer<typeof WorkerConditionsResponseSchema>;
export type TWorkerConditionInList = TWorkerConditionsResponse['conditions'][number];
