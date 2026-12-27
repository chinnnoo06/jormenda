import type { ColumnDef } from '@tanstack/react-table';
import { auditLogActionColumn, auditLogActorColumn, auditLogDateColumn, auditLogDetailColumn } from '@/components/dashboard/audit-log/auditLogColumns';
import type { TAuditLogForAdmin } from '@/schemas/audit-log/auditLog.schemas';

// Columnas de la bitácora de una empresa en el panel del admin.
export const AUDIT_LOGS_COLUMNS: ColumnDef<TAuditLogForAdmin>[] = [
  auditLogDateColumn(),
  auditLogActorColumn(),
  auditLogActionColumn(),
  auditLogDetailColumn(),
];
