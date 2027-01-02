import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useIncident } from '@/hooks/workday/incident/useIncident';
import { VoidIncidentFormSchema, type TVoidIncidentForm } from '@/schemas/workday/incident/incident.form.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Label } from '@/components/dashboard/ui/form/Label';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';
import { Textarea } from '@/components/dashboard/ui/form/Textarea';

type TVoidIncidentFormProps = {
  workerId: string;
  incidentId: string;
  onSuccess: () => void;
  onCancel: () => void;
};

export const VoidIncidentForm = ({ workerId, incidentId, onSuccess, onCancel }: TVoidIncidentFormProps) => {
  const { voidIncident } = useIncident({ workerId });

  const { register, handleSubmit, formState: { errors } } = useForm<TVoidIncidentForm>({
    resolver: zodResolver(VoidIncidentFormSchema),
    defaultValues: { reason: '' },
  });

  useEffect(() => {
    if (voidIncident.error) toast.error(voidIncident.error, { id: `void-incident-${incidentId}`, toasterId: MODAL_TOASTER_ID });
  }, [voidIncident.error, incidentId]);

  useEffect(() => {
    if (!voidIncident.success) return;
    toast.success(voidIncident.success, { id: `void-incident-${incidentId}` });
    onSuccess();
  }, [voidIncident.success, incidentId, onSuccess]);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => voidIncident.handleVoidIncident({ incidentId, data }))}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="voidIncidentReason">Motivo</Label>
          <Textarea id="voidIncidentReason" placeholder="Ej. Se capturaron mal las fechas." aria-invalid={!!errors.reason} {...register('reason')} />
          {errors.reason ? <SpanError message={errors.reason.message} /> : <HelpText>Queda en la bitácora. Máximo 1000 caracteres.</HelpText>}
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" variant="danger" type="submit" loading={voidIncident.loading}>
          {voidIncident.loading ? 'Anulando…' : 'Anular incidencia'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
