import { useFormContext, useWatch } from 'react-hook-form';
import type { TWeeklySalariesForm } from '@/schemas/workday/weekly-salary/weekly-salary.form.schemas';
import { formatMoney, toCents, toMoneyInput } from '@/utils/formatMoney';
import type { TWeeklyCutRow } from './weeklyCutColumns';

// Pago estimado de la fila: lo calcula el backend con el salario guardado. Si el campo ya no coincide con lo guardado,
// explica qué falta: el prellenado de la semana anterior o un salario escrito que todavía no se guarda.
export const WeeklyEstimateCell = ({ worker }: { worker: TWeeklyCutRow }) => {
  const { control } = useFormContext<TWeeklySalariesForm>();
  const value = (useWatch({ control, name: `salaries.${worker.publicId}.dailySalary` }) ?? '').trim();
  const changed = value !== '' && toCents(value) !== worker.dailySalaryCents;

  if (worker.payTotalCents !== null && !changed) return <span className="tabular-nums block text-right font-medium">{formatMoney(worker.payTotalCents)}</span>;

  const prefilled = worker.dailySalaryCents === null && worker.previousDailySalaryCents !== null && value === toMoneyInput(worker.previousDailySalaryCents);
  const text = prefilled ? 'Semana anterior · al guardar' : changed ? 'Al guardar' : '—';

  return <span className="block text-right whitespace-nowrap text-secondary">{text}</span>;
};
