import { Faq } from '@/components/landing/sections/Faq';
import { useGetPricingCatalog } from '@/hooks/catalog/useGetPricingCatalog';
import { getPricingFaq } from '@/utils/data/landing/pricingPage';

// Las preguntas del cobro llevan las cifras del backend; si no llegan, las respuestas se dicen sin cifras.
export const PricingFaq = () => {
  const { data: pricing } = useGetPricingCatalog({ throwOnError: false });

  return <Faq title="Dudas sobre el cobro" description="Lugares, tramos, IVA y cómo se paga." items={getPricingFaq(pricing)} />;
};
