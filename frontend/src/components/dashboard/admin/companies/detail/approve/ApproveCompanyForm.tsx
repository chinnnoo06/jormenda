import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { FormSection } from '../../../../ui/form/FormSection';
import { FormSkeleton } from '../../../../ui/skeletons/FormSkeleton';
import { HelpText } from '../../../../ui/form/HelpText';
import { Label } from '../../../../ui/form/Label';
import { Select } from '../../../../ui/form/Select';
import { SpanError } from '../../../../ui/form/SpanError';
import { Textarea } from '../../../../ui/form/Textarea';
import { useGetPlansCatalog } from '@/hooks/catalog/useGetPlansCatalog';
import { useCompany } from '@/hooks/company/useCompany';
import { ApproveCompanyFormSchema, type TApproveCompanyForm } from '@/schemas/company/company.form.schemas';
import { getPlanOptionLabel, MONTH_OPTIONS } from '@/utils/data/dashboard/servicePeriodOptions';
import { MODAL_TOASTER_ID } from '@/utils/toast';

type TApproveCompanyFormProps = {
  companyId: number;
  onSuccess: () => void;
  onCancel: () => void;
};

export const ApproveCompanyForm = ({ companyId, onSuccess, onCancel }: TApproveCompanyFormProps) => {
  const { approveCompany } = useCompany({ companyId });
  const { data: catalog } = useGetPlansCatalog();

  const { register, handleSubmit, formState: { errors } } = useForm<TApproveCompanyForm>({
    resolver: zodResolver(ApproveCompanyFormSchema),
    defaultValues: { planId: '', months: '1', note: '' },
  });

  useEffect(() => {
    if (approveCompany.error) toast.error(approveCompany.error, { id: 'approve-company', toasterId: MODAL_TOASTER_ID });
  }, [approveCompany.error]);

  useEffect(() => {
    if (approveCompany.success) {
      toast.success(approveCompany.success, { id: 'approve-company' });
      onSuccess();
    }
  }, [approveCompany.success, onSuccess]);

  const onSubmit = (data: TApproveCompanyForm) => approveCompany.handleApproveCompany(data);

  if (!catalog) return <FormSkeleton fields={3} />;

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="planId">Plan</Label>
          <Select id="planId" aria-invalid={!!errors.planId} {...register('planId')}>
            <option value="" disabled>Elige un plan</option>
            {catalog.plans.map((plan) => (
              <option key={plan.id} value={plan.id}>{getPlanOptionLabel(plan)}</option>
            ))}
          </Select>
          <SpanError message={errors.planId?.message} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="months">Meses</Label>
          <Select id="months" aria-invalid={!!errors.months} {...register('months')}>
            {MONTH_OPTIONS.map((month) => (
              <option key={month.value} value={month.value}>{month.label}</option>
            ))}
          </Select>
          {errors.months ? <SpanError message={errors.months.message} /> : <HelpText>De 1 a 36.</HelpText>}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="note" optional>Nota</Label>
          <Textarea id="note" placeholder="Ej. Pagó por transferencia." aria-invalid={!!errors.note} {...register('note')} />
          <SpanError message={errors.note?.message} />
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={approveCompany.loading}>
          {approveCompany.loading ? 'Aprobando…' : 'Aprobar'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
