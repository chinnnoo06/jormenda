import { useCallback, useEffect } from 'react';
import { FormProvider, useForm, useWatch, type FieldErrors } from 'react-hook-form';
import { useBeforeUnload, useBlocker, useOutletContext } from 'react-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useWeeklySalaries } from '@/hooks/workday/weekly-salary/useWeeklySalaries';
import { WeeklySalariesFormSchema, type TWeeklySalariesForm, type TWeeklySalaryRow } from '@/schemas/workday/weekly-salary/weekly-salary.form.schemas';
import type { TWeeklyCloseWorker } from '@/schemas/workday/weekly-salary/weekly-salary.response.schemas';
import { toCents, toMoneyInput } from '@/utils/formatMoney';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { ConfirmModal } from '@/components/dashboard/ui/modal/ConfirmModal';
import { DataTable, type TDataTablePagination } from '@/components/dashboard/ui/table/DataTable';
import type { TDataTableFilter } from '@/components/dashboard/ui/table/DataTableFacetedFilter';
import type { TDataTableSearch } from '@/components/dashboard/ui/table/DataTableToolbar';
import { ApplySameWageForm } from './ApplySameWageForm';
import { WEEKLY_CUT_COLUMNS } from './weeklyCutColumns';
import { WEEKLY_SALARIES_FORM_ID } from './WeeklyWageInput';

type TWeeklySalariesFormProps = {
  weekStartDate: string;
  workers: TWeeklyCloseWorker[];
  legend: string;
  search: TDataTableSearch;
  filter: TDataTableFilter;
  pagination: TDataTablePagination;
  refreshing: boolean;
  filtered: boolean;
};

// La fila de un trabajador: el salario guardado o, si no hay, el de la semana anterior para prellenar.
const toFormRow = (worker: TWeeklyCloseWorker): TWeeklySalaryRow => ({
  savedSalaryCents: worker.dailySalaryCents,
  previousSalaryCents: worker.previousDailySalaryCents,
  dailySalary: toMoneyInput(worker.dailySalaryCents ?? worker.previousDailySalaryCents),
});

// Mientras un campo recién pintado se registra, su fila puede no tener todavía más que el texto.
const valueOf = (row: TWeeklySalaryRow) => (row.dailySalary ?? '').trim();
const isKnown = (row?: TWeeklySalaryRow) => row !== undefined && row.savedSalaryCents !== undefined;

// Con valor y distinto de lo guardado: los prellenados y los cambiados. Es lo que manda «Guardar salarios».
const isPending = (row: TWeeklySalaryRow) => isKnown(row) && valueOf(row) !== '' && toCents(valueOf(row)) !== row.savedSalaryCents;
// Sigue con el de la semana anterior: se guarda también, y se avisa junto al botón.
const isPrefilled = (row: TWeeklySalaryRow) =>
  isKnown(row) && row.savedSalaryCents === null && row.previousSalaryCents !== null && valueOf(row) === toMoneyInput(row.previousSalaryCents);
// Lo que escribió el dueño (o «Usar para los N»): distinto de lo que trae la fila. Los prellenados no cuentan.
const isEdited = (row: TWeeklySalaryRow) => {
  if (!isKnown(row)) return false;
  const value = valueOf(row);
  return (value === '' ? null : toCents(value)) !== (row.savedSalaryCents ?? row.previousSalaryCents);
};

// Salarios del corte: la lista llega de 20 en 20 y la búsqueda y el filtro los resuelve el backend. El formulario guarda
// cada salario por el publicId del trabajador, así que lo escrito se queda al cargar más, buscar o filtrar, y «Guardar
// salarios» manda todo lo pendiente de lo que se ha cargado, aunque ya no se vea.
export const WeeklySalariesForm = ({ weekStartDate, workers, legend, search, filter, pagination, refreshing, filtered }: TWeeklySalariesFormProps) => {
  const readOnly = useOutletContext<boolean>();
  const { upsertWeeklySalaries } = useWeeklySalaries({ weekStartDate });

  const form = useForm<TWeeklySalariesForm>({
    resolver: zodResolver(WeeklySalariesFormSchema),
    defaultValues: { salaries: {} },
  });
  const { handleSubmit, setValue, reset, getValues, control } = form;

  // Cada página, búsqueda o filtro que llega suma sus trabajadores. Los que ya estaban se quedan como están, salvo que
  // cambie lo guardado (después de guardar): entonces la fila se actualiza, pero conserva lo que se haya escrito.
  useEffect(() => {
    const current = getValues('salaries');
    const changed = workers.filter((worker) => {
      const row = current[worker.publicId];
      return !isKnown(row) || row.savedSalaryCents !== worker.dailySalaryCents;
    });
    if (changed.length === 0) return;

    const next = { ...current };
    changed.forEach((worker) => {
      const row = current[worker.publicId];
      next[worker.publicId] = isKnown(row) && isEdited(row) ? { ...row, savedSalaryCents: worker.dailySalaryCents } : toFormRow(worker);
    });
    reset({ salaries: next }, { keepErrors: true });
  }, [workers, getValues, reset]);

  const salaries = Object.values(useWatch({ control, name: 'salaries' }) ?? {});
  const pending = salaries.filter(isPending).length;
  const prefilled = salaries.filter(isPrefilled).length;
  const edited = salaries.some(isEdited);

  // Con algo escrito sin guardar, avisa antes de cambiar de semana o de página. Buscar y filtrar no cuentan: no se pierde nada.
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      edited &&
      (currentLocation.pathname !== nextLocation.pathname ||
        new URLSearchParams(currentLocation.search).get('semana') !== new URLSearchParams(nextLocation.search).get('semana')),
  );
  // Cerrar o recargar la pestaña: el navegador muestra su propio aviso.
  useBeforeUnload(
    useCallback(
      (event: BeforeUnloadEvent) => {
        if (edited) event.preventDefault();
      },
      [edited],
    ),
  );

  const rows = workers.map((worker) => ({ ...worker, weekStartDate }));

  useEffect(() => {
    if (upsertWeeklySalaries.error) toast.error(upsertWeeklySalaries.error, { id: 'upsert-weekly-salaries' });
  }, [upsertWeeklySalaries.error]);

  // Lo que se mandó ya está guardado (todo o nada): deja de contar como pendiente, también en las filas que ya no se ven.
  useEffect(() => {
    if (!upsertWeeklySalaries.success) return;
    toast.success(upsertWeeklySalaries.success, { id: 'upsert-weekly-salaries' });
    const saved = Object.fromEntries(
      Object.entries(getValues('salaries')).map(([workerId, row]) => {
        if (!isPending(row)) return [workerId, row];
        const cents = toCents(valueOf(row));
        return [workerId, { ...row, savedSalaryCents: cents, dailySalary: toMoneyInput(cents) }];
      }),
    );
    reset({ salaries: saved });
  }, [upsertWeeklySalaries.success, reset, getValues]);

  const applyToRows = (dailySalary: string) =>
    rows.forEach((row) => setValue(`salaries.${row.publicId}.dailySalary`, dailySalary, { shouldValidate: true }));

  // Si algún error quedó en una fila que ya no se ve (otra búsqueda o filtro), se dice cómo verlo.
  const onInvalid = (errors: FieldErrors<TWeeklySalariesForm>) => {
    const visible = new Set(rows.map((row) => row.publicId));
    const hidden = Object.keys(errors.salaries ?? {}).some((workerId) => !visible.has(workerId));
    toast.error(hidden ? 'Revisa los salarios marcados; algunos están ocultos por la búsqueda o el filtro' : 'Revisa los salarios marcados', { id: 'upsert-weekly-salaries' });
  };

  return (
    <FormProvider {...form}>
      <form id={WEEKLY_SALARIES_FORM_ID} noValidate onSubmit={handleSubmit((data) => upsertWeeklySalaries.handleUpsertWeeklySalaries(data), onInvalid)} />
      <Card
        title="Salarios de la semana"
        description="Salario diario ordinario, sin horas extra. Se prellena con el de la semana anterior."
        action={<ApplySameWageForm count={rows.length} onApply={applyToRows} />}
        footer={
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <p className="text-xs text-secondary lg:max-w-3xl lg:text-sm">{legend}</p>
            <div className="flex flex-col gap-2 lg:items-end">
              {prefilled > 0 && !readOnly && (
                <p className="tabular-nums">{prefilled === 1 ? 'Incluye 1 salario de la semana anterior' : `Incluye ${prefilled} salarios de la semana anterior`}</p>
              )}
              <ActionButton type="submit" form={WEEKLY_SALARIES_FORM_ID} disabled={readOnly || pending === 0} loading={upsertWeeklySalaries.loading} width="responsive">
                {upsertWeeklySalaries.loading ? 'Guardando…' : pending > 0 ? `Guardar salarios (${pending})` : 'Guardar salarios'}
                <HiOutlineCheck aria-hidden />
              </ActionButton>
            </div>
          </div>
        }
      >
        <DataTable
          columns={WEEKLY_CUT_COLUMNS}
          data={rows}
          search={search}
          filters={[filter]}
          pagination={pagination}
          refreshing={refreshing}
          emptyText={filtered ? 'Ningún trabajador coincide con la búsqueda.' : 'Nadie tiene horas esta semana.'}
        />
      </Card>
      <ConfirmModal
        open={blocker.state === 'blocked'}
        onOpenChange={(open) => !open && blocker.reset?.()}
        title="¿Salir sin guardar?"
        desc="Tienes salarios sin guardar en esta semana. Si sales, se pierden."
        confirmText="Salir sin guardar"
        cancelBtnText="Seguir aquí"
        destructive
        handleConfirm={() => blocker.proceed?.()}
      />
    </FormProvider>
  );
};
