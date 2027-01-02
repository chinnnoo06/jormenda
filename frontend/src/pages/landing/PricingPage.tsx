import { Founders } from '@/components/landing/pricing/Founders';
import { Pricing } from '@/components/landing/pricing/tiers/Pricing';
import { PricingCalculator } from '@/components/landing/pricing/calculator/PricingCalculator';
import { PricingFaq } from '@/components/landing/pricing/PricingFaq';
import { ArtCards } from '@/components/landing/sections/ArtCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { PRICING_INCLUDES } from '@/utils/data/landing/pricingPage';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';

// `/precios`
export const PricingPage = () => (
  <>
    <CenterHero
      eyebrow="Precios"
      title="Pagas por los lugares"
      highlight="que usas"
      text="Un lugar es un trabajador activo a la vez. Todas las funciones en cualquier tramo, y lo pruebas gratis antes de pagar."
      cta={[TRIAL_CTA, TRIAL_HREF]}
      more={['Calcular mi precio', '#calculadora']}
    />
    <Pricing />
    <PricingCalculator />
    <Founders />
    <ArtCards id="incluye" title="Incluido en" highlight="cualquier tramo" titleSize="hero" items={PRICING_INCLUDES} />
    <PricingFaq />
    <CtaBreaker />
  </>
);
