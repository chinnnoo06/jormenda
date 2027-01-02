import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { FormSection } from '../../../../ui/form/FormSection';
import { Input } from '../../../../ui/form/Input';
import { Label } from '../../../../ui/form/Label';
import { SpanError } from '../../../../ui/form/SpanError';
import { Textarea } from '../../../../ui/form/Textarea';
import { useCompany } from '@/hooks/company/useCompany';
import { UpdateCompanyLegalNameFormSchema, type TUpdateCompanyLegalNameForm } from '@/schemas/company/company.form.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';

type TUpdateCompanyLegalNameFormProps = {
  companyId: number;
  legalName: string;
  onSuccess: () => void;
  onCancel: () => void;
};

export const UpdateCompanyLegalNameForm = ({ companyId, legalName, onSuccess, onCancel }: TUpdateCompanyLegalNameFormProps) => {
  const { updateCompanyLegalName } = useCompany({ companyId });

  const { register, handleSubmit, formState: { errors } } = useForm<TUpdateCompanyLegalNameForm>({
    resolver: zodResolver(UpdateCompanyLegalNameFormSchema),
    defaultValues: { legalName, reason: '' },
  });

  useEffect(() => {
    if (updateCompanyLegalName.error) toast.error(updateCompanyLegalName.error, { id: 'update-company-legal-name', toasterId: MODAL_TOASTER_ID });
  }, [updateCompanyLegalName.error]);

  useEffect(() => {
    if (updateCompanyLegalName.success) {
      toast.success(updateCompanyLegalName.success, { id: 'update-company-legal-name' });
      onSuccess();
    }
  }, [updateCompanyLegalName.success, onSuccess]);

  const onSubmit = (data: TUpdateCompanyLegalNameForm) => updateCompanyLegalName.handleUpdateCompanyLegalName(data);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="legalName">Razón social nueva</Label>
          <Input id="legalName" autoComplete="off" aria-invalid={!!errors.legalName} {...register('legalName')} />
          <SpanError message={errors.legalName?.message} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="reason">Motivo</Label>
          <Textarea id="reason" placeholder="Queda en la bitácora de la empresa." aria-invalid={!!errors.reason} {...register('reason')} />
          <SpanError message={errors.reason?.message} />
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={updateCompanyLegalName.loading}>
          {updateCompanyLegalName.loading ? 'Guardando…' : 'Guardar cambio'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
