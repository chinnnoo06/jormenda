import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { RegisterCompanyFormSchema, type TRegisterCompanyForm } from '@/schemas/auth/auth.form.schemas';
import { MEXICO_TIME_ZONES, WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';
import { getInitials } from '@/utils/dashboard/initials';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { HelpText } from '../../ui/form/HelpText';
import { ImageField } from '../../ui/form/ImageField';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { Select } from '../../ui/form/Select';
import { SpanError } from '../../ui/form/SpanError';
import { FormSkeleton } from '../../ui/skeletons/FormSkeleton';
import { useGetCompanyFormCatalog } from '@/hooks/catalog/useGetCompanyFormCatalog';

type TRegisterCompanyStepProps = {
  defaultValues?: TRegisterCompanyForm;
  onSubmit: (company: TRegisterCompanyForm) => void;
};

const EMPTY_COMPANY: TRegisterCompanyForm = {
  tradeName: '',
  industryId: '',
  stateId: '',
  timeZone: 'America/Mexico_City',
  weekStartDay: 'monday',
};

export const RegisterCompanyStep = ({ defaultValues, onSubmit }: TRegisterCompanyStepProps) => {
  const { register, handleSubmit, control, setValue, formState: { errors } } = useForm<TRegisterCompanyForm>({
    resolver: zodResolver(RegisterCompanyFormSchema),
    defaultValues: defaultValues ?? EMPTY_COMPANY,
  });

  const [companyLogo, tradeName] = useWatch({ control, name: ['companyLogo', 'tradeName'] });

  const { data: catalog } = useGetCompanyFormCatalog();
  if (!catalog) return <FormSkeleton fields={6} />;

  // Al elegir el estado se prellena su zona horaria; después se puede cambiar.
  const stateField = register('stateId', {
    onChange: (event) => {
      const state = catalog.states.find(({ id }) => String(id) === event.target.value);
      if (state) setValue('timeZone', state.defaultTimeZone, { shouldValidate: true });
    },
  });

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="tradeName">Nombre de la empresa</Label>
          <Input id="tradeName" autoComplete="organization" placeholder="Ej. Abarrotes Pérez – Sucursal Centro" aria-invalid={!!errors.tradeName} {...register('tradeName')} />
          {errors.tradeName ? (
            <SpanError message={errors.tradeName.message} />
          ) : (
            <HelpText>El que usan tus trabajadores y clientes. Si tienes sucursales en cuentas distintas, pon aquí cuál es.</HelpText>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="industryId">Giro</Label>
          <Select id="industryId" required aria-invalid={!!errors.industryId} {...register('industryId')}>
            <option value="" disabled>Elige el giro de tu negocio</option>
            {catalog.industries.map(({ id, name }) => (
              <option key={id} value={String(id)}>{name}</option>
            ))}
          </Select>
          {errors.industryId ? <SpanError message={errors.industryId.message} /> : <HelpText>Con él te mostramos los avisos que aplican a tu tipo de negocio.</HelpText>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="stateId">Estado</Label>
            <Select id="stateId" required aria-invalid={!!errors.stateId} {...stateField}>
              <option value="" disabled>Elige un estado</option>
              {catalog.states.map(({ id, name }) => (
                <option key={id} value={String(id)}>{name}</option>
              ))}
            </Select>
            <SpanError message={errors.stateId?.message} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="timeZone">Zona horaria</Label>
            <Select id="timeZone" aria-invalid={!!errors.timeZone} {...register('timeZone')}>
              {MEXICO_TIME_ZONES.map((zone) => (
                <option key={zone.value} value={zone.value}>{zone.label}</option>
              ))}
            </Select>
            {errors.timeZone ? <SpanError message={errors.timeZone.message} /> : <HelpText>Se llena sola según el estado. Puedes cambiarla.</HelpText>}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="weekStartDay">Día de inicio de semana</Label>
          <Select id="weekStartDay" aria-invalid={!!errors.weekStartDay} {...register('weekStartDay')}>
            {WEEK_DAY_OPTIONS.map((day) => (
              <option key={day.value} value={day.value}>{day.label}</option>
            ))}
          </Select>
          {errors.weekStartDay ? <SpanError message={errors.weekStartDay.message} /> : <HelpText>Con él se cuentan las horas de cada semana y el corte semanal.</HelpText>}
        </div>

        <ImageField
          image={companyLogo ?? null}
          onChange={(file) => setValue('companyLogo', file ?? undefined, { shouldValidate: true })}
          error={errors.companyLogo?.message}
          label="Logo de tu empresa"
          optional
          initials={getInitials(tradeName ?? '')}
          shape="square"
          help="JPG, PNG o WebP. Sin logo mostramos las iniciales."
        />
      </FormSection>

      <ActionButton type="submit" width="full">
        Continuar
        <HiOutlineArrowRight aria-hidden />
      </ActionButton>
    </form>
  );
};
