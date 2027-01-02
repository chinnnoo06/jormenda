import type { TAuditLog } from '@/schemas/audit-log/auditLog.schemas';
import { describeAuditLog } from '@/utils/dashboard/auditLog';

type TAuditLogDetailProps = {
  log: TAuditLog;
  /** La de la empresa: respaldo para las horas de las correcciones que no guardaron la suya. */
  timeZone?: string;
};

export const AuditLogDetail = ({ log, timeZone }: TAuditLogDetailProps) => {
  const { detail, before, after } = describeAuditLog(log, timeZone);

  return (
    <div className="flex min-w-64 flex-col gap-2 whitespace-normal">
      {detail && <p className="text-secondary">{detail}</p>}
      {(before || after) && (
        <p className="tabular-nums inline-flex min-h-6 w-fit flex-wrap items-center gap-2 rounded-xl bg-surface px-2 transition-colors duration-300 group-hover:bg-card">
          {before && <span className="text-secondary line-through">{before}</span>}
          {before && after && (
            <span className="text-secondary" aria-hidden>
              →
            </span>
          )}
          {after && <span className="font-medium">{after}</span>}
        </p>
      )}
    </div>
  );
};
