import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { useGetPricingCatalog } from '@/hooks/catalog/useGetPricingCatalog';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { pesosFromCents } from '@/utils/landing/pricing';
import { staggerParent } from '@/utils/motion/reveal';
import { PriceTierCard } from '@/components/landing/pricing/tiers/PriceTierCard';

const CUSTOM_QUOTE_URL = `${CONTACT_WHATSAPP.url}?text=${encodeURIComponent('Hola, quiero cotizar Jormenda para más de 500 trabajadores.')}`;

// Los tramos de un vistazo, con los precios del backend; el detalle y la calculadora viven en /precios. Si los precios
// no llegan, la sección se queda con el texto y el botón, sin cifras (nunca la pantalla 500).
export const PriceTeaser = () => {
  const { data: pricing } = useGetPricingCatalog({ throwOnError: false });
  const baseCents = pricing?.tiers[0]?.baseCents;
  const lastTier = pricing?.tiers.at(-1);

  return (
    <section id="precios" className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex min-w-0 flex-col gap-4 lg:w-8/12">
          {baseCents != null ? <SectionTitle highlight={pesosFromCents(baseCents)} trail="al mes">Desde</SectionTitle> : <SectionTitle>Pagas por lugares</SectionTitle>}
          <p className="max-w-4xl text-xl font-medium text-balance text-secondary lg:text-2xl">
            Pagas por lugares: <strong className="font-medium text-main">cuántos trabajadores activos tienes a la vez.</strong>
            {pricing && ` Con el anual pagas ${pricing.annualMonthsPaid} de cada 12 meses y lo pruebas ${pricing.trial.days} días gratis.`}
          </p>
        </div>
        <LinkButton href="/precios" variant="dark" className="self-start lg:self-end">Calcular mi precio</LinkButton>
      </div>

      {pricing && (
        <>
          <Reveal variants={staggerParent()}>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {pricing.tiers.map((tier, index) => (
                <PriceTierCard key={tier.minWorkers} tier={tier} index={index} count={pricing.tiers.length} annualMonthsPaid={pricing.annualMonthsPaid} />
              ))}
            </ul>
          </Reveal>
          <p className="text-sm text-secondary lg:text-base">
            Precios en pesos mexicanos, más IVA.
            {lastTier?.maxWorkers != null && (
              <>
                {` Más de ${lastTier.maxWorkers} lugares: `}
                <UnderlineLink href={CUSTOM_QUOTE_URL} className="text-main">escríbenos y lo cotizamos</UnderlineLink>.
              </>
            )}
          </p>
        </>
      )}
    </section>
  );
};
