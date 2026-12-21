import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { FormSection } from '../../../../ui/form/FormSection';
import { Label } from '../../../../ui/form/Label';
import { SpanError } from '../../../../ui/form/SpanError';
import { Textarea } from '../../../../ui/form/Textarea';
import { useCompany } from '@/hooks/company/useCompany';
import { SuspendCompanyFormSchema, type TSuspendCompanyForm } from '@/schemas/company/company.form.schemas';

type TSuspendCompanyFormProps = {
  companyId: number;
  onSuccess: () => void;
  onCancel: () => void;
};

export const SuspendCompanyForm = ({ companyId, onSuccess, onCancel }: TSuspendCompanyFormProps) => {
  const { suspendCompany } = useCompany({ companyId });

  const { register, handleSubmit, formState: { errors } } = useForm<TSuspendCompanyForm>({
    resolver: zodResolver(SuspendCompanyFormSchema),
    defaultValues: { reason: '' },
  });

  useEffect(() => {
    if (suspendCompany.error) toast.error(suspendCompany.error, { id: 'suspend-company' });
  }, [suspendCompany.error]);

  useEffect(() => {
    if (suspendCompany.success) {
      toast.success(suspendCompany.success, { id: 'suspend-company' });
      onSuccess();
    }
  }, [suspendCompany.success, onSuccess]);

  const onSubmit = (data: TSuspendCompanyForm) => suspendCompany.handleSuspendCompany(data);

  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="reason">Motivo de la suspensión</Label>
          <Textarea id="reason" placeholder="Queda en la bitácora de la empresa." aria-invalid={!!errors.reason} {...register('reason')} />
          <SpanError message={errors.reason?.message} />
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <ActionButton variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton type="submit" variant="danger" loading={suspendCompany.loading}>
          {suspendCompany.loading ? 'Suspendiendo…' : 'Suspender'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
