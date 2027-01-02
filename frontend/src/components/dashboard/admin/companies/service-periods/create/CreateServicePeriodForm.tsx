import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { Checkbox } from '../../../../ui/form/Checkbox';
import { FormSection } from '../../../../ui/form/FormSection';
import { FormSkeleton } from '../../../../ui/skeletons/FormSkeleton';
import { HelpText } from '../../../../ui/form/HelpText';
import { Input } from '../../../../ui/form/Input';
import { Label } from '../../../../ui/form/Label';
import { OptionCards } from '../../../../ui/form/OptionCards';
import { Select } from '../../../../ui/form/Select';
import { SpanError } from '../../../../ui/form/SpanError';
import { Textarea } from '../../../../ui/form/Textarea';
import { useGetPricingCatalog } from '@/hooks/catalog/useGetPricingCatalog';
import { useGetServicePeriodPreview } from '@/hooks/company/service-period/useGetServicePeriodPreview';
import { useServicePeriod } from '@/hooks/company/service-period/useServicePeriod';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { CreateServicePeriodFormSchema, type TCreateServicePeriodForm } from '@/schemas/company/service-period/service-period.form.schemas';
import { ANNUAL_MONTH_OPTIONS, MONTHLY_MONTH_OPTIONS, SERVICE_PERIOD_TYPE_OPTIONS } from '@/utils/data/dashboard/servicePeriodOptions';
import { todayIn } from '@/utils/formatDate';
import { getServicePeriodStatus } from '@/utils/dashboard/servicePeriodStatus';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ServicePeriodQuote } from '../../../../service-periods/ServicePeriodQuote';

type TCreateServicePeriodFormProps = {
  company: TCompanyForAdmin;
  onSuccess: () => void;
  onCancel: () => void;
};

// Renovación: lugares, ciclo y meses (las fechas salen solas). Ampliación: solo los lugares nuevos, hasta el fin del periodo vigente.
// Más lugares que el último tramo de precios: se captura el precio mensual acordado. Una cortesía no tiene costo ni referencia
// de pago y pide la nota.
export const CreateServicePeriodForm = ({ company, onSuccess, onCancel }: TCreateServicePeriodFormProps) => {
  const { createServicePeriod } = useServicePeriod({ companyId: company.id });
  const { data: catalog } = useGetPricingCatalog();

  const today = todayIn(company.timeZone);
  const lastPeriod = company.servicePeriods.find((period) => !period.voidedAt);
  const canExpand = company.servicePeriods.some((period) => getServicePeriodStatus(period, today) === 'current');

  const { register, handleSubmit, setValue, control, formState: { errors } } = useForm<TCreateServicePeriodForm>({
    resolver: zodResolver(CreateServicePeriodFormSchema),
    defaultValues: {
      type: 'renewal',
      seats: String(lastPeriod?.seats ?? Math.max(company.activeWorkersCount, 1)),
      billingCycle: lastPeriod?.billingCycle ?? 'monthly',
      months: String(lastPeriod?.billingCycle === 'annual' ? 12 : 1),
      customMonthlyPrice: '',
      isComplimentary: false,
      paymentReference: '',
      note: '',
    },
  });

  const values = useWatch({ control }) as TCreateServicePeriodForm;
  // Como texto: useWatch puede regresar otro objeto con los mismos valores y reiniciaría la espera.
  const debounced = JSON.parse(useDebouncedValue(JSON.stringify(values))) as TCreateServicePeriodForm;
  const isValid = CreateServicePeriodFormSchema.safeParse(debounced).success;
  const { data: preview, isPlaceholderData } = useGetServicePeriodPreview({ companyId: company.id, data: debounced, enabled: isValid });

  useEffect(() => {
    if (createServicePeriod.error) toast.error(createServicePeriod.error, { id: 'create-service-period', toasterId: MODAL_TOASTER_ID });
  }, [createServicePeriod.error]);

  useEffect(() => {
    if (createServicePeriod.success) {
      toast.success(createServicePeriod.success, { id: 'create-service-period' });
      onSuccess();
    }
  }, [createServicePeriod.success, onSuccess]);

  const onSubmit = (data: TCreateServicePeriodForm) => createServicePeriod.handleCreateServicePeriod(data);

  if (!catalog) return <FormSkeleton fields={4} />;

  const maxListSeats = catalog.tiers.at(-1)?.maxWorkers ?? 0;
  const needsCustomPrice = Number(values.seats) > maxListSeats;
  const isRenewal = values.type === 'renewal';
  const monthOptions = values.billingCycle === 'annual' ? ANNUAL_MONTH_OPTIONS : MONTHLY_MONTH_OPTIONS;

  const changeCycle = (cycle: TCreateServicePeriodForm['billingCycle']) => {
    setValue('billingCycle', cycle);
    setValue('months', cycle === 'annual' ? '12' : '1');
  };

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        {canExpand && (
          <OptionCards
            legend="Tipo"
            name="type"
            options={SERVICE_PERIOD_TYPE_OPTIONS}
            onValueChange={(value) => setValue('type', value as TCreateServicePeriodForm['type'])}
          />
        )}
        <div className="flex flex-col gap-2">
          <Label htmlFor="seats">Lugares</Label>
          <Input id="seats" inputMode="numeric" autoComplete="off" aria-invalid={!!errors.seats} {...register('seats')} />
          {errors.seats ? (
            <SpanError message={errors.seats.message} />
          ) : (
            <HelpText>
              Trabajadores activos a la vez. Hoy tiene {company.activeWorkersCount}
              {isRenewal ? '; no puede ser menos.' : '; una ampliación debe tener más lugares que el periodo vigente.'}
            </HelpText>
          )}
        </div>
        {needsCustomPrice && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="customMonthlyPrice">Precio mensual acordado</Label>
            <Input id="customMonthlyPrice" inputMode="decimal" autoComplete="off" placeholder="Ej. 12500.00" aria-invalid={!!errors.customMonthlyPrice} {...register('customMonthlyPrice')} />
            {errors.customMonthlyPrice ? <SpanError message={errors.customMonthlyPrice.message} /> : <HelpText>En pesos, sin IVA. La tabla de precios llega hasta {maxListSeats} lugares.</HelpText>}
          </div>
        )}
        {isRenewal && (
          <>
            <OptionCards
              legend="Ciclo de pago"
              name="billingCycle"
              defaultValue={values.billingCycle}
              options={[
                { value: 'monthly', title: 'Mensual', detail: 'De 1 a 36 meses' },
                { value: 'annual', title: 'Anual', detail: `Paga ${catalog.annualMonthsPaid} de cada 12 meses` },
              ]}
              onValueChange={(value) => changeCycle(value as TCreateServicePeriodForm['billingCycle'])}
            />
            <div className="flex flex-col gap-2">
              <Label htmlFor="months">Meses</Label>
              <Select id="months" aria-invalid={!!errors.months} {...register('months')}>
                {monthOptions.map((month) => (
                  <option key={month.value} value={month.value}>{month.label}</option>
                ))}
              </Select>
              <SpanError message={errors.months?.message} />
            </div>
          </>
        )}
        <div className="flex flex-col gap-2">
          <Checkbox {...register('isComplimentary')}>Sin costo (cortesía)</Checkbox>
          <HelpText>Se registra con sus fechas y lugares, pero no se cobra ni cuenta para fundadoras.</HelpText>
        </div>
        {!values.isComplimentary && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="paymentReference" optional>Referencia del pago</Label>
            <Input id="paymentReference" autoComplete="off" placeholder="Ej. Transferencia 0412" aria-invalid={!!errors.paymentReference} {...register('paymentReference')} />
            <SpanError message={errors.paymentReference?.message} />
          </div>
        )}
        <div className="flex flex-col gap-2">
          <Label htmlFor="note" optional={!values.isComplimentary}>Nota</Label>
          <Textarea id="note" placeholder={values.isComplimentary ? 'Ej. Cortesía: empresa de un familiar.' : 'Ej. Pagó por WhatsApp el 3 de enero.'} aria-invalid={!!errors.note} {...register('note')} />
          <SpanError message={errors.note?.message} />
        </div>
        {isValid && <ServicePeriodQuote preview={preview} refreshing={isPlaceholderData} />}
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={createServicePeriod.loading} disabled={!!preview?.error}>
          {createServicePeriod.loading ? 'Registrando…' : values.isComplimentary ? 'Registrar cortesía' : 'Registrar pago'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
