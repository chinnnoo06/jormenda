import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Founders } from '@/components/landing/pricing/Founders';
import { Pricing } from '@/components/landing/pricing/Pricing';
import { ArtCards } from '@/components/landing/sections/ArtCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Faq } from '@/components/landing/sections/Faq';
import { PRICING_FAQ, PRICING_INCLUDES } from '@/utils/data/landing/pricingPage';

// `/precios`
export const PricingPage = () => (
  <>
    <CenterHero eyebrow="Precios" title="Pagas por la gente" mark="que registra" text="Tres paquetes con las mismas funciones. Solo cambia cuántas personas son." />
    <Pricing />
    <Founders />
    <ArtCards title="Los tres incluyen" items={PRICING_INCLUDES} />
    <Faq title="Dudas sobre el cobro" items={PRICING_FAQ} />
    <CtaBreaker />
  </>
);
