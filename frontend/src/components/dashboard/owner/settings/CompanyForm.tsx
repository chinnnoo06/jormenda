import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useCompany } from '@/hooks/company/useCompany';
import type { TCompanyFormCatalog } from '@/schemas/catalog/catalog.response.schemas';
import { UpdateCompanyFormSchema, type TUpdateCompanyForm } from '@/schemas/company/company.form.schemas';
import type { TCompanyForOwner } from '@/schemas/company/company.schemas';
import { MEXICO_TIME_ZONES } from '@/utils/data/dashboard/formOptions';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/dashboard/initials';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { AvatarField } from '../../ui/form/AvatarField';
import { FormSection } from '../../ui/form/FormSection';
import { HelpText } from '../../ui/form/HelpText';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { Select } from '../../ui/form/Select';
import { SpanError } from '../../ui/form/SpanError';

type TCompanyFormProps = {
  company: TCompanyForOwner;
  catalog: TCompanyFormCatalog;
  readOnly: boolean;
};

// Datos que el dueño edita mientras puede operar (prueba o servicio vigente). El logo se sube o se quita al momento.
// El domicilio, antes de la aprobación, solo se captura al activar la cuenta (es dato de la revisión).
export const CompanyForm = ({ company, catalog, readOnly }: TCompanyFormProps) => {
  const { updateCompany, updateLogo, deleteLogo } = useCompany();
  const isApproved = company.validationStatus === 'approved';

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<TUpdateCompanyForm>({
    resolver: zodResolver(UpdateCompanyFormSchema),
    defaultValues: {
      tradeName: company.tradeName,
      industryId: String(company.industry.id),
      address: company.address ?? '',
      stateId: String(company.state.id),
      timeZone: company.timeZone,
    },
  });

  // Un giro que ya no está activo no sale en el catálogo, pero la empresa puede conservarlo.
  const industries = catalog.industries.some(({ id }) => id === company.industry.id) ? catalog.industries : [...catalog.industries, company.industry];

  const stateField = register('stateId', {
    onChange: (event) => {
      const state = catalog.states.find(({ id }) => String(id) === event.target.value);
      if (state) setValue('timeZone', state.defaultTimeZone, { shouldValidate: true });
    },
  });

  useEffect(() => {
    if (updateCompany.error) toast.error(updateCompany.error, { id: 'update-company' });
  }, [updateCompany.error]);

  useEffect(() => {
    if (updateCompany.success) toast.success(updateCompany.success, { id: 'update-company' });
  }, [updateCompany.success]);

  useEffect(() => {
    if (updateLogo.error) toast.error(updateLogo.error, { id: 'update-company-logo' });
  }, [updateLogo.error]);

  useEffect(() => {
    if (updateLogo.success) toast.success(updateLogo.success, { id: 'update-company-logo' });
  }, [updateLogo.success]);

  useEffect(() => {
    if (deleteLogo.error) toast.error(deleteLogo.error, { id: 'delete-company-logo' });
  }, [deleteLogo.error]);

  useEffect(() => {
    if (deleteLogo.success) toast.success(deleteLogo.success, { id: 'delete-company-logo' });
  }, [deleteLogo.success]);

  const onSubmit = (data: TUpdateCompanyForm) => updateCompany.handleUpdateCompany(data);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <fieldset disabled={readOnly} className="contents">
        <FormSection>
          <AvatarField
            label="Logo"
            initials={getInitials(company.tradeName)}
            currentUrl={getUploadUrl('companies', company.logo)}
            shape="square"
            help="JPG, PNG o WebP, hasta 10 MB. Se guarda al elegirlo; sin logo mostramos las iniciales."
            disabled={readOnly}
            uploading={updateLogo.loading}
            removing={deleteLogo.loading}
            onSelect={(file) => updateLogo.handleUpdateLogo(file)}
            onRemove={() => deleteLogo.handleDeleteLogo()}
          />

          <div className="flex flex-col gap-2">
            <Label htmlFor="tradeName">Nombre de la empresa</Label>
            <Input id="tradeName" autoComplete="organization" maxLength={120} placeholder="Ej. Abarrotes Pérez – Sucursal Centro" aria-invalid={!!errors.tradeName} {...register('tradeName')} />
            {errors.tradeName ? (
              <SpanError message={errors.tradeName.message} />
            ) : (
              <HelpText>Como te conoce tu gente. Si tienes sucursales en cuentas distintas, pon aquí cuál es.</HelpText>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="industryId">Giro</Label>
            <Select id="industryId" required aria-invalid={!!errors.industryId} {...register('industryId')}>
              {industries.map(({ id, name }) => (
                <option key={id} value={String(id)}>{name}</option>
              ))}
            </Select>
            {errors.industryId ? <SpanError message={errors.industryId.message} /> : <HelpText>Decide qué avisos propios de tu giro aplican.</HelpText>}
          </div>

          {isApproved && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="address">Domicilio</Label>
              <Input id="address" autoComplete="street-address" maxLength={250} placeholder="Calle, número, colonia, código postal y municipio" aria-invalid={!!errors.address} {...register('address')} />
              {errors.address ? <SpanError message={errors.address.message} /> : <HelpText>Hasta 250 caracteres.</HelpText>}
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Label htmlFor="stateId">Estado</Label>
            <Select id="stateId" required aria-invalid={!!errors.stateId} {...stateField}>
              {catalog.states.map(({ id, name }) => (
                <option key={id} value={String(id)}>{name}</option>
              ))}
            </Select>
            <SpanError message={errors.stateId?.message} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="timeZone">Zona horaria</Label>
            <Select id="timeZone" aria-invalid={!!errors.timeZone} {...register('timeZone')}>
              {MEXICO_TIME_ZONES.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </Select>
            {errors.timeZone ? <SpanError message={errors.timeZone.message} /> : <HelpText>Se llena sola al cambiar el estado. Solo afecta a las marcas nuevas.</HelpText>}
          </div>
        </FormSection>

        <ActionButton type="submit" loading={updateCompany.loading}>
          {updateCompany.loading ? 'Guardando…' : 'Guardar cambios'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </fieldset>
    </form>
  );
};
