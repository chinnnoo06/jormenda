import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import type { TWorkerToday } from '@/schemas/workday/time-record/time-record.response.schemas';
import { formatRecordTime } from '@/utils/formatDate';
import { toZonedParts } from '@/utils/zonedTime';

// Desde qué hora está en su estado (en la zona de su jornada). Fuera de turno solo si salió ese mismo día:
// una salida de días atrás no dice nada del día de hoy.
export const TeamTodaySince = ({ worker }: { worker: TWorkerToday }) => {
  const { data: session } = useGetOwnerMe();
  const { since, state, timeZone, localDate } = worker;

  if (!since || (state === 'none' && toZonedParts(since, timeZone).date !== localDate)) return <span className="text-secondary">—</span>;

  const time = formatRecordTime(since, timeZone, session?.company.timeZone ?? timeZone);
  return <span className="tabular-nums">{state === 'none' ? `Salió a las ${time}` : time}</span>;
};
