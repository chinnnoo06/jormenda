import { useForm } from 'react-hook-form';
import { useOutletContext } from 'react-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck } from 'react-icons/hi2';
import { WeeklySalaryFormSchema, type TWeeklySalaryForm } from '@/schemas/workday/weekly-salary/weekly-salary.form.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Input } from '@/components/dashboard/ui/form/Input';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';

type TApplySameWageFormProps = {
  count: number;
  onApply: (dailySalary: string) => void;
};

// «Usar para los N»: pone el mismo salario a los trabajadores que muestra la tabla (con la búsqueda y el filtro).
// Solo llena los campos: se guarda con «Guardar salarios».
export const ApplySameWageForm = ({ count, onApply }: TApplySameWageFormProps) => {
  const readOnly = useOutletContext<boolean>();
  const disabled = readOnly || count === 0;

  const { register, handleSubmit, reset, formState: { errors } } = useForm<TWeeklySalaryForm>({
    resolver: zodResolver(WeeklySalaryFormSchema),
    defaultValues: { dailySalary: '' },
  });

  const onSubmit = (data: TWeeklySalaryForm) => {
    onApply(data.dailySalary);
    reset();
  };

  return (
    <form className="flex flex-col gap-2" noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className="flex items-center gap-2">
        <div className="relative w-32">
          <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-secondary" aria-hidden>
            $
          </span>
          <Input
            inputMode="decimal"
            placeholder="0.00"
            aria-label="Salario diario ordinario para los trabajadores de la tabla"
            aria-invalid={!!errors.dailySalary}
            disabled={disabled}
            className="tabular-nums pl-8 text-right"
            {...register('dailySalary')}
          />
        </div>
        <ActionButton type="submit" variant="outline" disabled={disabled}>
          {count === 1 ? 'Usar para 1' : `Usar para los ${count}`}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
      <SpanError message={errors.dailySalary?.message} />
    </form>
  );
};
