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
import { RejectCompanyFormSchema, type TRejectCompanyForm } from '@/schemas/company/company.form.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';

type TRejectCompanyFormProps = {
  companyId: number;
  onSuccess: () => void;
  onCancel: () => void;
};

export const RejectCompanyForm = ({ companyId, onSuccess, onCancel }: TRejectCompanyFormProps) => {
  const { rejectCompany } = useCompany({ companyId });

  const { register, handleSubmit, formState: { errors } } = useForm<TRejectCompanyForm>({
    resolver: zodResolver(RejectCompanyFormSchema),
    defaultValues: { reason: '' },
  });

  useEffect(() => {
    if (rejectCompany.error) toast.error(rejectCompany.error, { id: 'reject-company', toasterId: MODAL_TOASTER_ID });
  }, [rejectCompany.error]);

  useEffect(() => {
    if (rejectCompany.success) {
      toast.success(rejectCompany.success, { id: 'reject-company' });
      onSuccess();
    }
  }, [rejectCompany.success, onSuccess]);

  const onSubmit = (data: TRejectCompanyForm) => rejectCompany.handleRejectCompany(data);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="reason">Motivo del rechazo</Label>
          <Textarea id="reason" placeholder="Ej. El RFC no coincide con la razón social." aria-invalid={!!errors.reason} {...register('reason')} />
          <SpanError message={errors.reason?.message} />
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" variant="danger" loading={rejectCompany.loading}>
          {rejectCompany.loading ? 'Rechazando…' : 'Rechazar'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
