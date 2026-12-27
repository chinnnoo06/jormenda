import { AuditLogDetail } from '@/components/dashboard/audit-log/AuditLogDetail';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import type { TAuditLogForOwner } from '@/schemas/audit-log/auditLog.schemas';

// La zona de la empresa sale de la sesión (ya en caché: la pide el layout).
export const AuditLogDetailForOwner = ({ log }: { log: TAuditLogForOwner }) => {
  const { data: session } = useGetOwnerMe();

  return <AuditLogDetail log={log} timeZone={session?.company.timeZone} />;
};
