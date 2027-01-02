import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useWorkerCondition } from '@/hooks/user/worker/condition/useWorkerCondition';
import { WorkerConditionFormSchema, type TWorkerConditionForm } from '@/schemas/user/worker/condition/condition.form.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { WorkerConditionForm } from '../WorkerConditionForm';

type TCreateConditionFormProps = {
  workerId: string;
  onSuccess: () => void;
  onCancel: () => void;
};

export const CreateConditionForm = ({ workerId, onSuccess, onCancel }: TCreateConditionFormProps) => {
  const { createCondition } = useWorkerCondition({ workerId });

  const { register, handleSubmit, control, formState: { errors } } = useForm<TWorkerConditionForm>({
    resolver: zodResolver(WorkerConditionFormSchema),
    defaultValues: { type: undefined, modality: '', startDate: '', endDate: '' },
  });
  const conditionType = useWatch({ control, name: 'type' });

  useEffect(() => {
    if (createCondition.error) toast.error(createCondition.error, { id: 'create-worker-condition', toasterId: MODAL_TOASTER_ID });
  }, [createCondition.error]);

  useEffect(() => {
    if (!createCondition.success) return;
    toast.success(createCondition.success, { id: 'create-worker-condition' });
    onSuccess();
  }, [createCondition.success, onSuccess]);

  return (
    <WorkerConditionForm
      register={register}
      errors={errors}
      conditionType={conditionType ?? ''}
      onSubmit={handleSubmit((data) => createCondition.handleCreateCondition(data))}
      onCancel={onCancel}
      loading={createCondition.loading}
      submitText="Registrar"
      loadingText="Registrando…"
    />
  );
};
