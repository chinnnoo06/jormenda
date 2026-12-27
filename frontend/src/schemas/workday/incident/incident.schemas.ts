import { z } from 'zod';

// Una incidencia en el detalle del dueño (GET /workers/:workerId/incidents), anuladas incluidas.
export const IncidentForOwnerSchema = z.object({
  publicId: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  note: z.string().nullable(),
  createdAt: z.string().datetime({ offset: true }),
  voidedAt: z.string().datetime({ offset: true }).nullable(),
  voidReason: z.string().nullable(),
  incidentType: z.object({ name: z.string() }),
  registeredBy: z.object({ fullName: z.string() }),
  voidedBy: z.object({ fullName: z.string() }).nullable(),
});

export type TIncidentForOwner = z.infer<typeof IncidentForOwnerSchema>;

// Una incidencia del trabajador (GET /my-workday/incidents): sin las anuladas ni quién la registró.
export const IncidentForWorkerSchema = z.object({
  publicId: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  note: z.string().nullable(),
  createdAt: z.string().datetime({ offset: true }),
  incidentType: z.object({ name: z.string() }),
});

export type TIncidentForWorker = z.infer<typeof IncidentForWorkerSchema>;
