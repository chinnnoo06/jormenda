import type { TPayEstimate } from '@/schemas/workday/daily-summary/daily-summary.response.schemas';
import { formatMinutes } from '@/utils/formatHours';
import { formatMoney } from '@/utils/formatMoney';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';
import { WeeklySalaryForm } from './WeeklySalaryForm';

// Cada concepto en su renglón; los que quedan en cero no se muestran (salvo ordinario y descanso).
const payRows = ({ lines }: TPayEstimate) =>
  lines
    ? [
        { label: `Ordinario (${lines.ordinary.days} días)`, amountCents: lines.ordinary.amountCents, always: true },
        { label: `Descanso (${lines.rest.workedDays} de ${lines.rest.workdaysPerRestDay} días)`, amountCents: lines.rest.amountCents, always: true },
        { label: `Extra dobles (${formatMinutes(lines.doubleOvertime.minutes)} h)`, amountCents: lines.doubleOvertime.amountCents },
        { label: `Extra triples (${formatMinutes(lines.tripleOvertime.minutes)} h)`, amountCents: lines.tripleOvertime.amountCents },
        { label: `Descanso trabajado (${lines.restDayWorked.days} días)`, amountCents: lines.restDayWorked.amountCents },
        { label: `Prima dominical (${lines.sundayPremium.days} domingos)`, amountCents: lines.sundayPremium.amountCents },
      ].filter((row) => row.always || row.amountCents > 0)
    : [];

type TEstimatedPayCardProps = {
  workerId: string;
  weekStartDate: string;
  pay: TPayEstimate;
};

// Pago estimado de la semana y la captura del salario diario de esa semana.
export const EstimatedPayCard = ({ workerId, weekStartDate, pay }: TEstimatedPayCardProps) => (
  <Card className="min-w-0 lg:w-3/7" title="Pago estimado" description="Con el salario diario que captures para esta semana.">
    <div className="flex flex-col gap-4">
      <WeeklySalaryForm key={`${weekStartDate}-${pay.dailySalaryCents}`} workerId={workerId} weekStartDate={weekStartDate} dailySalaryCents={pay.dailySalaryCents} />

      {pay.totalCents === null ? (
        <Notice title="Falta capturar el salario de esta semana">Captúralo para ver el pago estimado. Mientras, solo se muestran las horas.</Notice>
      ) : (
        <dl className="tabular-nums flex flex-col divide-y divide-line text-xs lg:text-sm">
          {payRows(pay).map((row) => (
            <div key={row.label} className="flex justify-between gap-4 py-2">
              <dt className="text-secondary">{row.label}</dt>
              <dd>{formatMoney(row.amountCents)}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-4 py-2 font-medium">
            <dt>Total estimado</dt>
            <dd>{formatMoney(pay.totalCents)}</dd>
          </div>
        </dl>
      )}

      <p className="text-xs text-secondary lg:text-sm">{pay.legend}</p>
    </div>
  </Card>
);
