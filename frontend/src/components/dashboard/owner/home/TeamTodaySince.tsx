import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import type { TWorkerToday } from '@/schemas/workday/time-record/time-record.response.schemas';
import { formatLocalDate, formatRecordTime, todayIn } from '@/utils/formatDate';
import { addDays } from '@/utils/dashboard/weekStart';
import { toZonedParts } from '@/utils/zonedTime';

// Desde qué hora está en su estado (en la zona de su jornada). Fuera de turno solo si salió ese mismo día:
// una salida de días atrás no dice nada del día de hoy.
export const TeamTodaySince = ({ worker }: { worker: TWorkerToday }) => {
  const { data: session } = useGetOwnerMe();
  const { since, state, timeZone, localDate } = worker;

  if (!since || (state === 'none' && toZonedParts(since, timeZone).date !== localDate)) return <span className="text-secondary">—</span>;

  const companyTimeZone = session?.company.timeZone ?? timeZone;
  const time = formatRecordTime(since, timeZone, companyTimeZone);
  if (state === 'none') return <span className="tabular-nums">Salió a las {time}</span>;

  // Un turno que empezó antes de hoy (p. ej. nocturno) dice de qué día es la hora.
  const sinceDate = toZonedParts(since, timeZone).date;
  const today = todayIn(companyTimeZone);
  const day = sinceDate >= today ? null : sinceDate === addDays(today, -1) ? 'ayer' : formatLocalDate(sinceDate);
  return <span className="tabular-nums">{day ? `${day}, ${time}` : time}</span>;
};
