import { useFormContext, useFormState, useWatch } from 'react-hook-form';
import { useOutletContext } from 'react-router';
import type { TWeeklySalariesForm } from '@/schemas/workday/weekly-salary/weekly-salary.form.schemas';
import { cn } from '@/utils/cn';
import { toMoneyInput } from '@/utils/formatMoney';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';
import type { TWeeklyCutRow } from './weeklyCutColumns';

// La etiqueta form del corte (WeeklySalariesForm) va aparte de la tabla, porque «Usar para los N» es otro form y no se
// pueden anidar; los campos se asocian a ella por su id.
export const WEEKLY_SALARIES_FORM_ID = 'weekly-salaries-form';

// Salario diario de un trabajador en el corte: el guardado de la semana o, si no hay, el de la semana anterior (sin
// guardar: borde punteado; «Semana anterior · al guardar» va en el pago estimado, para que la fila no crezca).
export const WeeklyWageInput = ({ worker }: { worker: TWeeklyCutRow }) => {
  const readOnly = useOutletContext<boolean>();
  const name = `salaries.${worker.publicId}.dailySalary` as const;
  const { register, control } = useFormContext<TWeeklySalariesForm>();
  const value = useWatch({ control, name });
  const { errors } = useFormState({ control, name });
  const error = errors.salaries?.[worker.publicId]?.dailySalary?.message;
  const prefilled = worker.dailySalaryCents === null && worker.previousDailySalaryCents !== null && value === toMoneyInput(worker.previousDailySalaryCents);
  const id = `wage-${worker.publicId}`;

  return (
    <div className="flex w-36 flex-col gap-2">
      <div className="relative">
        <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-secondary" aria-hidden>
          $
        </span>
        <Label htmlFor={id} className="sr-only">
          Salario diario ordinario de {worker.fullName}
        </Label>
        <Input
          id={id}
          title={prefilled ? 'Salario de la semana anterior, sin guardar' : undefined}
          form={WEEKLY_SALARIES_FORM_ID}
          placeholder="Falta"
          inputMode="decimal"
          disabled={readOnly}
          aria-invalid={!!error}
          className={cn('tabular-nums pl-8 text-right', prefilled && 'border-dashed')}
          {...register(name)}
        />
      </div>
      <SpanError message={error} />
    </div>
  );
};
