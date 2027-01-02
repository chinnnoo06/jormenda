import type { ReactNode } from 'react';
import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import type { TPricingQuote } from '@/schemas/catalog/catalog.response.schemas';
import { cn } from '@/utils/cn';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';
import { pesosFromCents } from '@/utils/landing/pricing';

type TPricingQuoteResultProps = {
  quote: TPricingQuote | null;
  error: string;
  seats: number;
  loading: boolean;
  refreshing: boolean;
  children: ReactNode;
};

// El resultado de la calculadora, en la caja roja: arriba la forma de pago (children), el precio al mes, el pago con IVA
// y, con la oferta abierta, el de fundadora. Arriba del último tramo, el mensaje del backend y la cotización por WhatsApp.
export const PricingQuoteResult = ({ quote, error, seats, loading, refreshing, children }: TPricingQuoteResultProps) => {
  const annual = quote?.billingCycle === 'annual';
  const perMonthCents = quote ? (annual ? Math.round(quote.amountCents / 12) : quote.monthlyPriceCents) : 0;
  const period = annual ? 'al año' : 'al mes';
  const quoteUrl = `${CONTACT_WHATSAPP.url}?text=${encodeURIComponent(`Hola, quiero cotizar Jormenda para ${seats} lugares.`)}`;

  return (
    <div className="flex min-w-0 flex-col justify-between gap-8 rounded-3xl bg-brand p-6 text-on-brand lg:w-1/2 lg:p-12">
      <div className="flex flex-col gap-8">
        {children}
        <div aria-live="polite" className={cn('flex flex-col gap-8 transition-opacity duration-300', refreshing && 'opacity-60')}>
          {error ? (
            <p className="text-base font-medium text-balance lg:text-lg">{error}</p>
          ) : quote ? (
            <>
              <div className="flex flex-col gap-4">
                <p className="text-6xl font-semibold tracking-tight tabular-nums lg:text-8xl">{pesosFromCents(perMonthCents)}</p>
                <div className="flex flex-col gap-1">
                  <p className="text-base font-medium lg:text-lg">
                    al mes + IVA, para {quote.seats} {quote.seats === 1 ? 'lugar' : 'lugares'}
                  </p>
                  {annual && (
                    <p className="text-sm font-medium lg:text-base">
                      Un pago de {pesosFromCents(quote.amountCents)} al año. Ahorras {pesosFromCents(quote.monthlyPriceCents * 12 - quote.amountCents)}.
                    </p>
                  )}
                  <p className="text-sm text-on-brand/80 lg:text-base">
                    {pesosFromCents(quote.totalCents)} {period} con IVA ({quote.vatPercent} %) incluido
                  </p>
                </div>
              </div>
              {quote.founder && (
                <p className="rounded-3xl bg-main p-4 text-sm lg:p-6 lg:text-base">
                  <strong className="font-medium">Como fundadora: {pesosFromCents(quote.founder.totalCents)} {period} con IVA.</strong>{' '}
                  <span className="text-on-brand/80">
                    {annual
                      ? `${pesosFromCents(quote.totalCents - quote.founder.totalCents)} menos que el anual normal: el ${quote.founder.discountPercent} % se aplica al mensual y no se suma a los meses gratis del anual. Si te toca uno de los lugares de la oferta.`
                      : `${quote.founder.discountPercent} % menos, si te toca uno de los lugares de la oferta.`}
                  </span>
                </p>
              )}
            </>
          ) : (
            <p className="text-base font-medium lg:text-lg">{loading ? 'Calculando tu precio…' : 'Escribe cuántas personas registran su jornada para ver tu precio.'}</p>
          )}
        </div>
      </div>
      {error ? (
        <LinkButton href={quoteUrl} variant="light" width="full">Cotizar por WhatsApp</LinkButton>
      ) : (
        <LinkButton href={TRIAL_HREF} variant="light" width="full">{TRIAL_CTA}</LinkButton>
      )}
    </div>
  );
};
