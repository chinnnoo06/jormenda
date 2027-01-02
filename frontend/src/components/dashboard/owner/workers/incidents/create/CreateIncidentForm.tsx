import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useGetIncidentFormCatalog } from '@/hooks/catalog/useGetIncidentFormCatalog';
import { useIncident } from '@/hooks/workday/incident/useIncident';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { CreateIncidentFormSchema, type TCreateIncidentForm } from '@/schemas/workday/incident/incident.form.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { Select } from '@/components/dashboard/ui/form/Select';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';
import { Textarea } from '@/components/dashboard/ui/form/Textarea';
import { FormSkeleton } from '@/components/dashboard/ui/skeletons/FormSkeleton';

type TCreateIncidentFormProps = {
  worker: TWorkerForOwner;
  onSuccess: () => void;
  onCancel: () => void;
};

export const CreateIncidentForm = ({ worker, onSuccess, onCancel }: TCreateIncidentFormProps) => {
  const { data: catalog } = useGetIncidentFormCatalog();
  const { createIncident } = useIncident({ workerId: worker.publicId });
  const [, setParams] = useSearchParams();

  const { register, handleSubmit, getValues, formState: { errors } } = useForm<TCreateIncidentForm>({
    resolver: zodResolver(CreateIncidentFormSchema),
    defaultValues: { incidentTypeId: '', startDate: '', endDate: '', note: '' },
  });

  useEffect(() => {
    if (createIncident.error) toast.error(createIncident.error, { id: 'create-incident', toasterId: MODAL_TOASTER_ID });
  }, [createIncident.error]);

  // Si el periodo ya tenía marcas, el backend la registra igual y avisa. La lista se mueve al año de la incidencia para que se vea.
  useEffect(() => {
    if (!createIncident.success) return;
    toast.success(createIncident.success, { id: 'create-incident' });
    if (createIncident.warning) toast.warning(createIncident.warning, { id: 'create-incident-warning' });
    setParams({ anio: getValues('startDate').slice(0, 4) });
    onSuccess();
  }, [createIncident.success, createIncident.warning, onSuccess, setParams, getValues]);

  if (!catalog) return <FormSkeleton fields={4} />;

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => createIncident.handleCreateIncident(data))}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="incidentType">Tipo</Label>
          <Select id="incidentType" required aria-invalid={!!errors.incidentTypeId} {...register('incidentTypeId')}>
            <option value="" disabled>Elige el tipo</option>
            {catalog.types.map((type) => (
              <option key={type.id} value={String(type.id)}>{type.name}</option>
            ))}
          </Select>
          {errors.incidentTypeId && <SpanError message={errors.incidentTypeId.message} />}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="incidentStart">Desde</Label>
            <Input id="incidentStart" type="date" min={worker.hireDate} aria-invalid={!!errors.startDate} {...register('startDate')} />
            {errors.startDate ? <SpanError message={errors.startDate.message} /> : <HelpText>Puede ser futura (vacaciones programadas).</HelpText>}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="incidentEnd">Hasta</Label>
            <Input id="incidentEnd" type="date" min={worker.hireDate} max={worker.terminationDate ?? undefined} aria-invalid={!!errors.endDate} {...register('endDate')} />
            {errors.endDate ? <SpanError message={errors.endDate.message} /> : <HelpText>Inclusive. Máximo 366 días.</HelpText>}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="incidentNote" optional>Nota</Label>
          <Textarea id="incidentNote" placeholder="Ej. Incapacidad del IMSS, folio 1234." aria-invalid={!!errors.note} {...register('note')} />
          {errors.note ? <SpanError message={errors.note.message} /> : <HelpText>El trabajador la ve. Máximo 500 caracteres.</HelpText>}
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={createIncident.loading}>
          {createIncident.loading ? 'Guardando…' : 'Registrar incidencia'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
