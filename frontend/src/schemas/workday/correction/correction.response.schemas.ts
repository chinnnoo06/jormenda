import { z } from 'zod';
import { CorrectionSchema } from './correction.schemas';

// GET /corrections: una página (cursor = id de la última fila)
export const CorrectionsResponseSchema = z.object({
  corrections: z.array(CorrectionSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable(),
  totalCount: z.number().nonnegative(),
});

export type TCorrectionsResponse = z.infer<typeof CorrectionsResponseSchema>;

// GET /corrections/pending-count: el contador del menú del dueño (como el de notificaciones sin leer).
export const PendingCountResponseSchema = z.object({
  pendingCount: z.number().nonnegative(),
});
