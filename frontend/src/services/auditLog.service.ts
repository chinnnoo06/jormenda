import {
  AuditLogsForAdminResponseSchema,
  AuditLogsForOwnerResponseSchema,
  type TAuditLogsForAdminResponse,
  type TAuditLogsForOwnerResponse,
} from '@/schemas/audit-log/auditLog.response.schemas';
import type { TAuditEntity } from '@/schemas/audit-log/auditLog.schemas';
import { api } from './api';

// --- Admin ---

export const getAuditLogsForAdmin = async (companyId: string, cursor: number | null, entity?: TAuditEntity): Promise<TAuditLogsForAdminResponse> => {
  const { data } = await api.get(`/admin/companies/${companyId}/audit-logs`, {
    params: { cursor: cursor ?? undefined, entity },
  });

  const result = AuditLogsForAdminResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /admin/companies/:companyId/audit-logs');

  return result.data;
};

// --- Dueño ---

export const getAuditLogsForOwner = async (cursor: number | null, entity?: TAuditEntity): Promise<TAuditLogsForOwnerResponse> => {
  const { data } = await api.get('/company/audit-logs', {
    params: { cursor: cursor ?? undefined, entity },
  });

  const result = AuditLogsForOwnerResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /company/audit-logs');

  return result.data;
};
