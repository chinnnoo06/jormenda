import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { BillingToggle } from '@/components/landing/pricing/calculator/BillingToggle';
import { PricingQuoteResult } from '@/components/landing/pricing/calculator/PricingQuoteResult';
import { PricingTierBreakdown } from '@/components/landing/pricing/calculator/PricingTierBreakdown';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { useGetPricingCatalog } from '@/hooks/catalog/useGetPricingCatalog';
import { useGetPricingQuote } from '@/hooks/catalog/useGetPricingQuote';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { PricingQuoteFormSchema, type TPricingQuoteForm } from '@/schemas/catalog/catalog.form.schemas';
import { fadeUpScale } from '@/utils/motion/reveal';

const DEFAULT_VALUES: TPricingQuoteForm = { seats: 25, billingCycle: 'annual' };

// El precio lo calcula siempre el backend (la misma cuenta que al registrar un pago): aquí solo se eligen lugares y ciclo.
// La barra llega a un lugar más que el último tramo, que es «Más de N»: ahí el backend responde que se cotiza por WhatsApp.
export const PricingCalculator = () => {
  const { data: pricing } = useGetPricingCatalog({ throwOnError: false });
  const { register, control, setValue, formState: { errors } } = useForm<TPricingQuoteForm>({
    resolver: zodResolver(PricingQuoteFormSchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onChange',
  });
  const values = useWatch({ control }) as TPricingQuoteForm;

  // Espera a que deje de escribir; mientras tanto la cotización de antes se ve atenuada.
  const debouncedJson = useDebouncedValue(JSON.stringify(values));
  const debounced = JSON.parse(debouncedJson) as TPricingQuoteForm;
  const settling = debouncedJson !== JSON.stringify(values);
  const isValid = PricingQuoteFormSchema.safeParse(debounced).success;
  const { data: preview, isPlaceholderData, isPending } = useGetPricingQuote({ data: debounced, enabled: isValid });

  const quote = isValid && !preview?.error ? (preview?.quote ?? null) : null;
  const refreshing = settling || isPlaceholderData;
  const lastListed = pricing ? Math.max(...pricing.tiers.map((tier) => tier.maxWorkers)) : null;
  const freeMonths = pricing ? 12 - pricing.annualMonthsPaid : 0;

  return (
    <section id="calculadora" className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
      <Reveal variants={fadeUpScale}>
        <form noValidate onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4 lg:flex-row">
          <div className="flex min-w-0 flex-col gap-8 rounded-3xl bg-card p-6 lg:w-1/2 lg:p-12">
            <div className="flex flex-col gap-4">
              <SectionTitle>¿Cuánto pagarías tú?</SectionTitle>
              <label htmlFor="lugares" className="text-base text-balance text-secondary lg:text-lg">¿Cuántas personas registran su jornada?</label>
            </div>
            <div className="flex flex-col gap-4">
              <input
                id="lugares"
                type="number"
                inputMode="numeric"
                min={1}
                aria-invalid={!!errors.seats}
                aria-describedby="lugares-ayuda"
                {...register('seats', { valueAsNumber: true })}
                className="h-20 w-full rounded-3xl border border-transparent bg-page px-6 text-4xl font-semibold tabular-nums outline-none transition-colors duration-300 [appearance:textfield] hover:border-line focus-visible:border-brand lg:h-28 lg:px-8 lg:text-6xl [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              {lastListed !== null && (
                <div className="flex flex-col gap-2">
                  <input
                    type="range"
                    min={1}
                    max={lastListed + 1}
                    value={Math.min(Math.max(values.seats || 1, 1), lastListed + 1)}
                    onChange={(e) => setValue('seats', Number(e.target.value), { shouldValidate: true })}
                    aria-label="Personas que registran su jornada"
                    aria-valuetext={Number(values.seats) > lastListed ? `Más de ${lastListed}` : `${values.seats} personas`}
                    className="h-2 w-full cursor-pointer accent-brand"
                  />
                  <div className="flex justify-between gap-4 text-sm text-secondary lg:text-base">
                    <span>1</span>
                    <span>Más de {lastListed}</span>
                  </div>
                </div>
              )}
              <p id="lugares-ayuda" className={errors.seats ? 'text-sm font-medium text-warning lg:text-base' : 'text-sm text-secondary lg:text-base'}>
                {errors.seats?.message ?? 'Cada persona activa ocupa un lugar. Las que das de baja no cuentan.'}
              </p>
            </div>
            {quote && <PricingTierBreakdown quote={quote} refreshing={refreshing} />}
          </div>
          <PricingQuoteResult
            quote={quote}
            error={isValid ? (preview?.error ?? '') : ''}
            seats={debounced.seats}
            loading={isValid && isPending}
            refreshing={refreshing}
          >
            <BillingToggle
              value={values.billingCycle}
              registration={register('billingCycle')}
              annualNote={freeMonths > 0 ? `${freeMonths} meses gratis` : undefined}
            />
          </PricingQuoteResult>
        </form>
      </Reveal>
      <p className="text-sm text-secondary lg:text-base">Precios en pesos mexicanos, más IVA. Cada tramo se cobra solo a los lugares que caen en él.</p>
    </section>
  );
};
