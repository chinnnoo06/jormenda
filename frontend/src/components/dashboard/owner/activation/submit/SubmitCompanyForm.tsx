import { useEffect } from 'react';
import { HiOutlinePaperAirplane, HiOutlineXMark } from 'react-icons/hi2';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { SubmitCompanyFormSchema, type TSubmitCompanyForm } from '@/schemas/company/company.form.schemas';
import type { TCompanyForOwner } from '@/schemas/company/company.schemas';
import type { TState } from '@/schemas/catalog/catalog.response.schemas';
import { useCompany } from '@/hooks/company/useCompany';
import { PERSON_TYPE_OPTIONS } from '@/utils/data/dashboard/companyLabels';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '../../../ui/buttons/ActionButton';
import { FormSection } from '../../../ui/form/FormSection';
import { HelpText } from '../../../ui/form/HelpText';
import { Input } from '../../../ui/form/Input';
import { Label } from '../../../ui/form/Label';
import { MaskedInput } from '../../../ui/form/MaskedInput';
import { OptionCards } from '../../../ui/form/OptionCards';
import { Select } from '../../../ui/form/Select';
import { SpanError } from '../../../ui/form/SpanError';

type TSubmitCompanyFormProps = {
  company: TCompanyForOwner;
  states: TState[];
  onSuccess?: () => void;
  /** Dentro de un modal: con «Cancelar» y los toasts de error encima del modal. */
  onCancel?: () => void;
};

// Activar la cuenta (los datos legales) o corregirlos tras un rechazo y volver a enviarlos a revisión.
export const SubmitCompanyForm = ({ company, states, onSuccess, onCancel }: TSubmitCompanyFormProps) => {
  const { submitCompany } = useCompany();
  const inModal = !!onCancel;

  const { register, handleSubmit, control, formState: { errors } } = useForm<TSubmitCompanyForm>({
    resolver: zodResolver(SubmitCompanyFormSchema),
    defaultValues: {
      personType: company.personType ?? 'legal_entity',
      legalName: company.legalName ?? '',
      rfc: company.rfc ?? '',
      address: company.address ?? '',
      stateId: String(company.state.id),
    },
  });

  const isLegalEntity = useWatch({ control, name: 'personType' }) === 'legal_entity';

  useEffect(() => {
    if (submitCompany.error) toast.error(submitCompany.error, { id: 'submit-company', toasterId: inModal ? MODAL_TOASTER_ID : undefined });
  }, [submitCompany.error, inModal]);

  useEffect(() => {
    if (submitCompany.success) {
      toast.success(submitCompany.success, { id: 'submit-company' });
      onSuccess?.();
    }
  }, [submitCompany.success, onSuccess]);

  const onSubmit = (data: TSubmitCompanyForm) => submitCompany.handleSubmitCompany(data);
  const submitText = company.validationStatus === 'rejected' ? 'Reenviar a revisión' : 'Enviar a revisión';

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <Controller
          name="personType"
          control={control}
          render={({ field }) => (
            <OptionCards legend="Tipo de persona" name={field.name} defaultValue={field.value} onValueChange={field.onChange} options={PERSON_TYPE_OPTIONS} />
          )}
        />

        <div className="flex flex-col gap-2">
          <Label htmlFor="legalName">Razón social</Label>
          <Input id="legalName" autoComplete="organization" placeholder="Ej. Transportes del Bajío, S.A. de C.V." aria-invalid={!!errors.legalName} {...register('legalName')} />
          {errors.legalName ? <SpanError message={errors.legalName.message} /> : <HelpText>Como aparece en tu constancia de situación fiscal.</HelpText>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="rfc">RFC</Label>
          <MaskedInput
            id="rfc"
            mask={isLegalEntity ? 'rfc12' : 'rfc13'}
            defaultValue={company.rfc ?? ''}
            autoComplete="off"
            spellCheck={false}
            placeholder={isLegalEntity ? '12 caracteres, ej. THB150312KQ8' : '13 caracteres, ej. PALR780214H52'}
            className="placeholder:normal-case"
            aria-invalid={!!errors.rfc}
            {...register('rfc')}
          />
          <SpanError message={errors.rfc?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="address">Domicilio</Label>
          <Input id="address" autoComplete="street-address" maxLength={250} placeholder="Calle, número, colonia, código postal y municipio" aria-invalid={!!errors.address} {...register('address')} />
          {errors.address ? <SpanError message={errors.address.message} /> : <HelpText>El de tu centro de trabajo. Hasta 250 caracteres.</HelpText>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="stateId">Estado</Label>
          <Select id="stateId" required aria-invalid={!!errors.stateId} {...register('stateId')}>
            <option value="" disabled>Elige un estado</option>
            {states.map(({ id, name }) => (
              <option key={id} value={String(id)}>{name}</option>
            ))}
          </Select>
          <SpanError message={errors.stateId?.message} />
        </div>
      </FormSection>

      {inModal ? (
        <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
          <ActionButton width="responsive" variant="outline" onClick={onCancel}>
            <HiOutlineXMark aria-hidden />
            Cancelar
          </ActionButton>
          <ActionButton width="responsive" type="submit" loading={submitCompany.loading}>
            {submitCompany.loading ? 'Enviando…' : submitText}
            <HiOutlinePaperAirplane aria-hidden />
          </ActionButton>
        </div>
      ) : (
        <ActionButton type="submit" width="full" loading={submitCompany.loading}>
          {submitCompany.loading ? 'Enviando…' : submitText}
          <HiOutlinePaperAirplane aria-hidden />
        </ActionButton>
      )}
    </form>
  );
};
