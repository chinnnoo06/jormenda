import type { ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import { MAX_RECORDS_RANGE_DAYS, RecordsRangeFormSchema, type TRecordsRangeForm } from '@/schemas/workday/time-record/time-record.form.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';

type TRecordsFilterProps = {
  from: string;
  to: string;
  onChange: (range: TRecordsRangeForm) => void;
  /** Botones al final del mismo renglón (p. ej. agregar una jornada completa). */
  actions?: ReactNode;
};

// Desde / hasta, con las mismas reglas que el backend. Va en la URL: ?desde=&hasta=. Campos de ancho fijo con «Ver» y
// las acciones en el extremo derecho, alineadas con ellos. El form es `contents` para que sus piezas entren al renglón y las acciones
// queden fuera de él: abren un modal con su propio formulario, y un form no puede ir dentro de otro.
export const RecordsFilter = ({ from, to, onChange, actions }: TRecordsFilterProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<TRecordsRangeForm>({
    resolver: zodResolver(RecordsRangeFormSchema),
    values: { from, to },
  });

  const error = errors.from?.message ?? errors.to?.message;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-end gap-2">
        <form className="contents" noValidate onSubmit={handleSubmit(onChange)}>
          <div className="flex w-full flex-col gap-2 sm:w-48">
            <Label htmlFor="records-from">Desde</Label>
            <Input id="records-from" type="date" aria-invalid={!!errors.from} {...register('from')} />
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-48">
            <Label htmlFor="records-to">Hasta</Label>
            <Input id="records-to" type="date" aria-invalid={!!errors.to} {...register('to')} />
          </div>
          <ActionButton type="submit" variant="outline">
            Ver
            <HiOutlineArrowRight aria-hidden />
          </ActionButton>
        </form>
        {actions && <div className="flex flex-wrap gap-2 sm:ml-auto">{actions}</div>}
      </div>
      {error ? <SpanError message={error} /> : <HelpText>Hasta {MAX_RECORDS_RANGE_DAYS} días.</HelpText>}
    </div>
  );
};
