import type { TTodayResponse } from '@/schemas/workday/time-record/time-record.response.schemas';
import { WORKDAY_KIND } from '@/utils/data/dashboard/dailySummaryLabels';
import { formatLocalDate } from '@/utils/formatDate';
import { formatMinutes } from '@/utils/formatHours';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { ProgressBar } from '@/components/dashboard/ui/feedback/ProgressBar';

type TLimitRowProps = {
  label: string;
  done: number;
  limit: number;
  caption: string;
};

const NEAR_LIMIT = 85;

const LimitRow = ({ label, done, limit, caption }: TLimitRowProps) => {
  const value = limit > 0 ? (done / limit) * 100 : 0;

  return (
    <li className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4 text-xs lg:text-sm">
        <p className="font-medium text-main">{label}</p>
        <p className="tabular-nums text-secondary">
          <span className="font-medium text-main">{formatMinutes(done)}</span> / {formatMinutes(limit)}
        </p>
      </div>
      <ProgressBar value={value} tone={value >= NEAR_LIMIT ? 'alert' : 'brand'} label={`${label}: ${formatMinutes(done)} de ${formatMinutes(limit)}`} />
      <p className="text-xs text-secondary lg:text-sm">{caption}</p>
    </li>
  );
};

const remaining = (done: number, limit: number, over: string) =>
  done < limit ? `Te faltan ${formatMinutes(limit - done)} para tu límite.` : over;

// Lo que lleva contra sus límites: lo trabajado hoy (con la jornada abierta, contra el límite del tipo proyectado, igual que los avisos), las ordinarias de la semana, y la extra de la semana contra el tope de dobles.
export const TodayLimitsCard = ({ today }: { today: TTodayResponse }) => {
  const { week, state, projectedMaxDailyMinutes: maxDailyMinutes, projectedWorkdayKind: workdayKind } = today;
  const dayOvertime = today.doubleOvertimeMinutes + today.tripleOvertimeMinutes;
  const weekOvertime = week.totals.doubleOvertimeMinutes + week.totals.tripleOvertimeMinutes;

  return (
    <Card
      title="Tus límites"
      description={`Semana del ${formatLocalDate(week.startDate)} al ${formatLocalDate(week.endDate)}${week.lengthDays < 7 ? ` (semana corta de ${week.lengthDays} días: sus topes son proporcionales)` : ''}.`}
    >
      <ul className="flex flex-col gap-6">
        {today.records.length === 0 || maxDailyMinutes === null || workdayKind === null ? (
          <li className="text-xs text-secondary lg:text-sm">Tu límite de hoy aparece cuando registres tu entrada: depende de tu tipo de jornada.</li>
        ) : (
          <LimitRow
            label={`Hoy · jornada ${WORKDAY_KIND[workdayKind].toLowerCase()}${state === 'none' ? '' : ' (estimada)'}`}
            done={today.workedMinutes}
            limit={maxDailyMinutes}
            caption={
              today.isRestDayWorked
                ? 'Hoy es tu día de descanso: estas horas se pagan aparte y no cuentan para la semana ni como extra.'
                : remaining(today.workedMinutes, maxDailyMinutes, `Llevas ${formatMinutes(dayOvertime)} de extra hoy.`)
            }
          />
        )}
        <LimitRow
          label="Esta semana"
          done={week.totals.ordinaryMinutes}
          limit={week.limits.weeklyOrdinaryMaxMinutes}
          caption={remaining(week.totals.ordinaryMinutes, week.limits.weeklyOrdinaryMaxMinutes, 'Llegaste al tope de la semana: lo que sigue cuenta como extra.')}
        />
        <LimitRow
          label="Extra de la semana"
          done={weekOvertime}
          limit={week.limits.weeklyDoubleOvertimeMaxMinutes}
          caption={`Hasta ${formatMinutes(week.limits.weeklyDoubleOvertimeMaxMinutes)} son dobles; después, triples.`}
        />
      </ul>
    </Card>
  );
};
