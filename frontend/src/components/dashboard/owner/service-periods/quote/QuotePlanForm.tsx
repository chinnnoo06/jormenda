import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineXMark } from 'react-icons/hi2';
import { ActionButton } from '../../../ui/buttons/ActionButton';
import { LinkButton } from '../../../ui/buttons/LinkButton';
import { FormSection } from '../../../ui/form/FormSection';
import { FormSkeleton } from '../../../ui/skeletons/FormSkeleton';
import { HelpText } from '../../../ui/form/HelpText';
import { Input } from '../../../ui/form/Input';
import { Label } from '../../../ui/form/Label';
import { OptionCards } from '../../../ui/form/OptionCards';
import { Select } from '../../../ui/form/Select';
import { SpanError } from '../../../ui/form/SpanError';
import { Notice } from '../../../ui/feedback/Notice';
import { ServicePeriodQuote } from '../../../service-periods/ServicePeriodQuote';
import { useGetPricingCatalog } from '@/hooks/catalog/useGetPricingCatalog';
import { useGetCompanyPlanQuote } from '@/hooks/company/service-period/useGetCompanyPlanQuote';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import type { TCompanyPlan } from '@/schemas/company/company.schemas';
import { OwnerPlanQuoteFormSchema, type TOwnerPlanQuoteForm } from '@/schemas/company/service-period/service-period.form.schemas';
import type { TServicePeriodQuote } from '@/schemas/company/service-period/service-period.schemas';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { ANNUAL_MONTH_OPTIONS, BILLING_CYCLE_LABEL, MONTHLY_MONTH_OPTIONS, SERVICE_PERIOD_TYPE_LABEL, SERVICE_PERIOD_TYPE_OPTIONS } from '@/utils/data/dashboard/servicePeriodOptions';
import { getServicePeriodStatus } from '@/utils/dashboard/servicePeriodStatus';
import { formatLocalDate, todayIn } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';

type TQuotePlanFormProps = {
  companyPlan: TCompanyPlan;
  tradeName: string;
  timeZone: string;
  onCancel: () => void;
};

// El mensaje lleva la cotización tal cual la calculó el backend, para que al registrar el pago se elija lo mismo.
const toWhatsAppUrl = (tradeName: string, quote: TServicePeriodQuote) => {
  const months = `${quote.months} ${quote.months === 1 ? 'mes' : 'meses'}`;
  const text = [
    `Hola, quiero contratar Jormenda para ${tradeName}.`,
    `${SERVICE_PERIOD_TYPE_LABEL[quote.type]}: ${quote.seats} lugares, ${BILLING_CYCLE_LABEL[quote.billingCycle].toLowerCase()} por ${months}.`,
    `Del ${formatLocalDate(quote.startDate)} al ${formatLocalDate(quote.endDate)}, total ${formatMoney(quote.totalCents)}${quote.vatCents > 0 ? ' con IVA' : ''}.`,
  ].join(' ');
  return `${CONTACT_WHATSAPP.url}?text=${encodeURIComponent(text)}`;
};

// Lo mismo que elige el admin al registrar el pago: tipo (ampliar, solo con un periodo vigente), lugares, ciclo y meses.
// Contratar es un enlace (no un window.open tras validar, que el navegador puede bloquear): solo con la cotización al día.
// La cotización es del backend, con las fechas y el descuento de fundadora reales. Contratar requiere la cuenta aprobada.
export const QuotePlanForm = ({ companyPlan, tradeName, timeZone, onCancel }: TQuotePlanFormProps) => {
  const { data: catalog } = useGetPricingCatalog();
  const { currentPeriod, activeWorkersCount, servicePeriods, validationStatus } = companyPlan;

  const today = todayIn(timeZone);
  const canExpand = servicePeriods.some((period) => getServicePeriodStatus(period, today) === 'current');
  const canContract = validationStatus === 'approved';

  const { register, handleSubmit, setValue, control, formState: { errors } } = useForm<TOwnerPlanQuoteForm>({
    resolver: zodResolver(OwnerPlanQuoteFormSchema),
    defaultValues: {
      type: 'renewal',
      seats: String(currentPeriod?.seats ?? Math.max(activeWorkersCount, 1)),
      billingCycle: currentPeriod?.billingCycle ?? 'monthly',
      months: String(currentPeriod?.billingCycle === 'annual' ? 12 : 1),
    },
  });

  const values = useWatch({ control }) as TOwnerPlanQuoteForm;
  // Como texto: useWatch puede regresar otro objeto con los mismos valores y reiniciaría la espera.
  const debouncedJson = useDebouncedValue(JSON.stringify(values));
  const debounced = JSON.parse(debouncedJson) as TOwnerPlanQuoteForm;
  // Mientras corre la espera, la cotización en pantalla es de los valores anteriores: no se manda.
  const settling = debouncedJson !== JSON.stringify(values);
  const isValid = OwnerPlanQuoteFormSchema.safeParse(debounced).success;
  const { data: preview, isPlaceholderData } = useGetCompanyPlanQuote({ data: debounced, enabled: isValid });

  if (!catalog) return <FormSkeleton fields={3} />;

  const quote = isValid && !settling && !isPlaceholderData && !preview?.error ? preview?.quote : null;
  const isRenewal = values.type === 'renewal';
  const monthOptions = values.billingCycle === 'annual' ? ANNUAL_MONTH_OPTIONS : MONTHLY_MONTH_OPTIONS;

  const changeCycle = (cycle: TOwnerPlanQuoteForm['billingCycle']) => {
    setValue('billingCycle', cycle);
    setValue('months', cycle === 'annual' ? '12' : '1');
  };

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(() => undefined)}>
      <FormSection>
        {canExpand && (
          <OptionCards
            legend="Tipo"
            name="type"
            options={SERVICE_PERIOD_TYPE_OPTIONS}
            onValueChange={(value) => setValue('type', value as TOwnerPlanQuoteForm['type'])}
          />
        )}
        <div className="flex flex-col gap-2">
          <Label htmlFor="quote-seats">Lugares</Label>
          <Input id="quote-seats" inputMode="numeric" autoComplete="off" aria-invalid={!!errors.seats} {...register('seats')} />
          {errors.seats ? (
            <SpanError message={errors.seats.message} />
          ) : (
            <HelpText>
              Cuántos trabajadores activos puedes tener a la vez. Hoy tienes {activeWorkersCount}
              {isRenewal ? '; no pueden ser menos.' : '; una ampliación lleva más lugares que tu periodo vigente.'}
            </HelpText>
          )}
        </div>
        {isRenewal && (
          <>
            <OptionCards
              legend="Ciclo de pago"
              name="billingCycle"
              defaultValue={values.billingCycle}
              options={[
                { value: 'monthly', title: 'Mensual', detail: 'De 1 a 36 meses' },
                { value: 'annual', title: 'Anual', detail: `Pagas ${catalog.annualMonthsPaid} de cada 12 meses` },
              ]}
              onValueChange={(value) => changeCycle(value as TOwnerPlanQuoteForm['billingCycle'])}
            />
            <div className="flex flex-col gap-2">
              <Label htmlFor="quote-months">Meses</Label>
              <Select id="quote-months" aria-invalid={!!errors.months} {...register('months')}>
                {monthOptions.map((month) => (
                  <option key={month.value} value={month.value}>{month.label}</option>
                ))}
              </Select>
              <SpanError message={errors.months?.message} />
            </div>
          </>
        )}
        {isValid && <ServicePeriodQuote preview={preview} refreshing={isPlaceholderData} audience="owner" />}
        {canContract ? (
          <p className="text-xs text-secondary lg:text-sm">El precio y las fechas se confirman al registrar tu pago.</p>
        ) : (
          <Notice title="Para contratar, activa tu cuenta">
            {validationStatus === 'pending'
              ? 'Estamos revisando tus datos. En cuanto la aprobemos podrás contratar con esta cotización.'
              : 'Captura los datos legales de tu empresa en «Activa tu cuenta». Al aprobarla podrás contratar con esta cotización.'}
          </Notice>
        )}
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cerrar
        </ActionButton>
        {canContract &&
          (quote ? (
            <LinkButton width="responsive" href={toWhatsAppUrl(tradeName, quote)}>
              <FaWhatsapp aria-hidden />
              Contratar por WhatsApp
            </LinkButton>
          ) : (
            <ActionButton width="responsive" disabled>
              <FaWhatsapp aria-hidden />
              Contratar por WhatsApp
            </ActionButton>
          ))}
      </div>
    </form>
  );
};
