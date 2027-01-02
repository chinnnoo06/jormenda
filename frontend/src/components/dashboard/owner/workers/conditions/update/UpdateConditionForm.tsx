import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useWorkerCondition } from '@/hooks/user/worker/condition/useWorkerCondition';
import { WorkerConditionFormSchema, type TWorkerConditionForm } from '@/schemas/user/worker/condition/condition.form.schemas';
import type { TWorkerCondition } from '@/schemas/user/worker/condition/condition.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { WorkerConditionForm } from '../WorkerConditionForm';

type TUpdateConditionFormProps = {
  workerId: string;
  condition: TWorkerCondition;
  onSuccess: () => void;
  onCancel: () => void;
};

export const UpdateConditionForm = ({ workerId, condition, onSuccess, onCancel }: TUpdateConditionFormProps) => {
  const { updateCondition } = useWorkerCondition({ workerId });

  const { register, handleSubmit, control, formState: { errors } } = useForm<TWorkerConditionForm>({
    resolver: zodResolver(WorkerConditionFormSchema),
    defaultValues: { type: condition.type, modality: condition.modality ?? '', startDate: condition.startDate, endDate: condition.endDate ?? '' },
  });
  const conditionType = useWatch({ control, name: 'type' });

  useEffect(() => {
    if (updateCondition.error) toast.error(updateCondition.error, { id: 'update-worker-condition', toasterId: MODAL_TOASTER_ID });
  }, [updateCondition.error]);

  useEffect(() => {
    if (!updateCondition.success) return;
    toast.success(updateCondition.success, { id: 'update-worker-condition' });
    onSuccess();
  }, [updateCondition.success, onSuccess]);

  return (
    <WorkerConditionForm
      register={register}
      errors={errors}
      conditionType={conditionType}
      onSubmit={handleSubmit((data) => updateCondition.handleUpdateCondition(data))}
      onCancel={onCancel}
      loading={updateCondition.loading}
      submitText="Guardar cambios"
      loadingText="Guardando…"
    />
  );
};
