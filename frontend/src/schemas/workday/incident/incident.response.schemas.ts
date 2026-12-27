import { z } from 'zod';
import { IncidentForOwnerSchema, IncidentForWorkerSchema } from './incident.schemas';

export const IncidentsForOwnerResponseSchema = z.object({
  from: z.string(),
  to: z.string(),
  incidents: z.array(IncidentForOwnerSchema),
});

// POST /workers/:workerId/incidents: warning si el periodo ya tiene marcas (se registra igual).
export const CreateIncidentResponseSchema = z.object({
  message: z.string(),
  warning: z.string().nullable(),
});

export type TIncidentsForOwnerResponse = z.infer<typeof IncidentsForOwnerResponseSchema>;

export const IncidentsForWorkerResponseSchema = z.object({
  from: z.string(),
  to: z.string(),
  incidents: z.array(IncidentForWorkerSchema),
});

export type TIncidentsForWorkerResponse = z.infer<typeof IncidentsForWorkerResponseSchema>;
