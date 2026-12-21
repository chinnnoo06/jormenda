import { HiOutlineBuildingOffice2, HiOutlinePaperAirplane, HiOutlineUser } from 'react-icons/hi2';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ResubmitCompanyFormSchema, type TResubmitCompanyForm, type TResubmitCompanyFormInput } from '@/schemas/company/company.form.schemas';
import type { TCompanyForOwner } from '@/schemas/company/company.schemas';
import type { TState } from '@/schemas/catalog/catalog.response.schemas';
import { resubmitCompany } from '@/services/company/company.service';
import { ActionButton } from '../ui/buttons/ActionButton';
import { FormSection } from '../ui/form/FormSection';
import { HelpText } from '../ui/form/HelpText';
import { Input } from '../ui/form/Input';
import { Label } from '../ui/form/Label';
import { MaskedInput } from '../ui/form/MaskedInput';
import { OptionCards } from '../ui/form/OptionCards';
import { Select } from '../ui/form/Select';
import { SpanError } from '../ui/form/SpanError';

type TRejectedCompanyFormProps = {
  company: TCompanyForOwner;
  states: TState[];
  onSuccess: () => void;
};

// Corregir los datos que rechazamos y reenviar la empresa a revisión.
export const RejectedCompanyForm = ({ company, states, onSuccess }: TRejectedCompanyFormProps) => {
  const { register, handleSubmit, control, formState: { errors } } = useForm<TResubmitCompanyFormInput, unknown, TResubmitCompanyForm>({
    resolver: zodResolver(ResubmitCompanyFormSchema),
    defaultValues: {
      personType: company.personType,
      legalName: company.legalName,
      rfc: company.rfc,
      address: company.address,
      stateId: String(company.state.id),
    },
  });

  const isLegalEntity = useWatch({ control, name: 'personType' }) === 'legal_entity';

  const { mutate, isPending } = useMutation({
    mutationFn: resubmitCompany,
    onSuccess: (state) => {
      if (state.error) {
        toast.error(state.error, { id: 'resubmit-company' });
        return;
      }
      toast.success(state.success, { id: 'resubmit-company' });
      onSuccess();
    },
  });

  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit((data) => mutate(data))}>
      <FormSection>
        <Controller
          name="personType"
          control={control}
          render={({ field }) => (
            <OptionCards
              legend="Tipo de persona"
              name={field.name}
              defaultValue={field.value}
              onValueChange={field.onChange}
              options={[
                { value: 'legal_entity', title: 'Persona moral', detail: 'S.A., S. de R.L., etc.', icon: <HiOutlineBuildingOffice2 className="size-4 lg:size-4.5" aria-hidden /> },
                { value: 'individual', title: 'Persona física', detail: 'Con actividad empresarial', icon: <HiOutlineUser className="size-4 lg:size-4.5" aria-hidden /> },
              ]}
            />
          )}
        />

        <div className="flex flex-col gap-2">
          <Label htmlFor="legalName">Razón social</Label>
          <Input id="legalName" autoComplete="organization" placeholder="Ej. Transportes del Bajío, S.A. de C.V." aria-invalid={!!errors.legalName} {...register('legalName')} />
          <SpanError message={errors.legalName?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="rfc">RFC</Label>
          <MaskedInput
            id="rfc"
            mask={isLegalEntity ? 'rfc12' : 'rfc13'}
            defaultValue={company.rfc}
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
          {errors.address ? <SpanError message={errors.address.message} /> : <HelpText>Hasta 250 caracteres.</HelpText>}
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

      <ActionButton type="submit" width="full" loading={isPending}>
        {isPending ? 'Enviando…' : 'Reenviar a revisión'}
        <HiOutlinePaperAirplane aria-hidden />
      </ActionButton>
    </form>
  );
};
