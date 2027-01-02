import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { PriceTierCard } from '@/components/landing/pricing/tiers/PriceTierCard';
import { useGetPricingCatalog } from '@/hooks/catalog/useGetPricingCatalog';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';
import { staggerParent } from '@/utils/motion/reveal';

// Los tramos del backend, uno por tarjeta (las mismas del inicio), y un solo renglón de botones al pie: un tramo no se elige
// (los lugares lo deciden), así que las tarjetas no llevan botón. Si los precios no llegan, quedan el texto y los botones.
export const Pricing = () => {
  const { data: pricing } = useGetPricingCatalog({ throwOnError: false });
  const lastTier = pricing?.tiers.at(-1);
  const customQuoteUrl = `${CONTACT_WHATSAPP.url}?text=${encodeURIComponent(`Hola, quiero cotizar Jormenda para más de ${lastTier?.maxWorkers ?? 500} trabajadores.`)}`;

  return (
    <section id="tramos" className="mx-auto mt-24 flex w-full max-w-[1600px] flex-col gap-8 px-4 lg:mt-32 lg:px-8">
      <div className="flex flex-col gap-4">
        <SectionTitle className="max-w-4xl">Un precio por tramo</SectionTitle>
        <p className="max-w-3xl text-base text-balance text-secondary lg:text-lg">
          Cada lugar paga el precio de su tramo: si pasas a otro, solo los lugares nuevos cuestan lo del tramo nuevo. Todas las funciones, en cualquier tramo.
        </p>
      </div>
      {pricing && (
        <Reveal variants={staggerParent()}>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {pricing.tiers.map((tier, index) => (
              <PriceTierCard key={tier.minWorkers} tier={tier} index={index} count={pricing.tiers.length} annualMonthsPaid={pricing.annualMonthsPaid} />
            ))}
          </ul>
        </Reveal>
      )}
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-sm text-secondary lg:text-base">
          Precios en pesos mexicanos, más IVA.
          {lastTier && (
            <>
              {` Más de ${lastTier.maxWorkers} lugares: `}
              <UnderlineLink href={customQuoteUrl} className="text-main">escríbenos y lo cotizamos</UnderlineLink>.
            </>
          )}
        </p>
        <div className="flex w-full shrink-0 flex-col gap-4 small:w-auto small:flex-row">
          <LinkButton href={TRIAL_HREF} width="responsive">{TRIAL_CTA}</LinkButton>
          <LinkButton href="#calculadora" variant="dark" width="responsive">Calcular mi precio</LinkButton>
        </div>
      </div>
    </section>
  );
};
