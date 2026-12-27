import { z } from 'zod';
import { AuditLogForAdminSchema, AuditLogForOwnerSchema } from './auditLog.schemas';

// GET /admin/companies/:companyId/audit-logs: una página (cursor = id de la última fila)
export const AuditLogsForAdminResponseSchema = z.object({
  auditLogs: z.array(AuditLogForAdminSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable(),
  totalCount: z.number().nonnegative(),
});

export type TAuditLogsForAdminResponse = z.infer<typeof AuditLogsForAdminResponseSchema>;

// GET /company/audit-logs: una página (cursor = id de la última fila)
export const AuditLogsForOwnerResponseSchema = z.object({
  auditLogs: z.array(AuditLogForOwnerSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable(),
  totalCount: z.number().nonnegative(),
});

export type TAuditLogsForOwnerResponse = z.infer<typeof AuditLogsForOwnerResponseSchema>;
