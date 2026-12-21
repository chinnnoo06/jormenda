import { AuditLogsForAdminResponseSchema, type TAuditLogsForAdminResponse } from '@/schemas/audit-log/auditLog.response.schemas';
import { api } from './api';

export const getAuditLogsForAdmin = async (companyId: string, cursor: number | null): Promise<TAuditLogsForAdminResponse> => {
  const { data } = await api.get(`/admin/companies/${companyId}/audit-logs`, {
    params: { cursor: cursor ?? undefined },
  });

  const result = AuditLogsForAdminResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /admin/companies/:companyId/audit-logs');

  return result.data;
};
