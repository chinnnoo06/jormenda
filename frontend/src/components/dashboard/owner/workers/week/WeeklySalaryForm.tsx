import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useOutletContext } from 'react-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useWeeklySalary } from '@/hooks/workday/weekly-salary/useWeeklySalary';
import { WeeklySalaryFormSchema, type TWeeklySalaryForm } from '@/schemas/workday/weekly-salary/weekly-salary.form.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';

type TWeeklySalaryFormProps = {
  workerId: string;
  weekStartDate: string;
  dailySalaryCents: number | null;
};

// Salario diario de una semana. Volver a guardarlo lo reemplaza (con bitácora si cambia).
export const WeeklySalaryForm = ({ workerId, weekStartDate, dailySalaryCents }: TWeeklySalaryFormProps) => {
  const readOnly = useOutletContext<boolean>();
  const { upsertWeeklySalary } = useWeeklySalary({ workerId, weekStartDate });

  const { register, handleSubmit, formState: { errors } } = useForm<TWeeklySalaryForm>({
    resolver: zodResolver(WeeklySalaryFormSchema),
    defaultValues: { dailySalary: dailySalaryCents !== null ? (dailySalaryCents / 100).toFixed(2) : '' },
  });

  useEffect(() => {
    if (upsertWeeklySalary.error) toast.error(upsertWeeklySalary.error, { id: 'upsert-weekly-salary' });
  }, [upsertWeeklySalary.error]);

  useEffect(() => {
    if (upsertWeeklySalary.success) toast.success(upsertWeeklySalary.success, { id: 'upsert-weekly-salary' });
  }, [upsertWeeklySalary.success]);

  return (
    <form className="flex flex-col gap-2" noValidate onSubmit={handleSubmit((data) => upsertWeeklySalary.handleUpsertWeeklySalary(data))}>
      <Label htmlFor="dailySalary">Salario diario ordinario (sin horas extra)</Label>
      <div className="flex items-start gap-2">
        <Input id="dailySalary" inputMode="decimal" placeholder="0.00" disabled={readOnly} aria-invalid={!!errors.dailySalary} {...register('dailySalary')} />
        <ActionButton type="submit" variant="outline" disabled={readOnly} loading={upsertWeeklySalary.loading}>
          {upsertWeeklySalary.loading ? 'Guardando…' : 'Guardar'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
      <SpanError message={errors.dailySalary?.message} />
    </form>
  );
};
