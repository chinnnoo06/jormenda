import { z } from 'zod';
import { SuccessResponseSchema } from '../../common/common.response.schemas';
import { WarningSchema } from '../../legal/warning/warning.schemas';
import { WorkerInListSchema } from './worker.schemas';

// GET /workers: una página (cursor = id de la última fila)
export const WorkersResponseSchema = z.object({
  workers: z.array(WorkerInListSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable(),
  totalCount: z.number().nonnegative(),
});

export type TWorkersResponse = z.infer<typeof WorkersResponseSchema>;

// POST /workers: el token de activación y los avisos del horario base
export const CreateWorkerResponseSchema = SuccessResponseSchema.extend({
  token: z.string(),
  warnings: z.array(WarningSchema),
});

// PATCH /workers/:workerId: los avisos del horario base
export const UpdateWorkerResponseSchema = SuccessResponseSchema.extend({
  warnings: z.array(WarningSchema),
});

// POST /workers/:workerId/activation-link: el token del enlace nuevo
export const ResetWorkerAccessResponseSchema = SuccessResponseSchema.extend({
  token: z.string(),
});
