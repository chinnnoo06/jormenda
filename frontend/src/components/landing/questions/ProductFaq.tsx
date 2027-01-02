import { Faq } from '@/components/landing/sections/Faq';
import { useGetPricingCatalog } from '@/hooks/catalog/useGetPricingCatalog';
import { getProductQuestions } from '@/utils/data/landing/questions';

// Las preguntas de Jormenda llevan las cifras del backend (precio y prueba); si no llegan, las respuestas se dicen sin cifras.
export const ProductFaq = () => {
  const { data: pricing } = useGetPricingCatalog({ throwOnError: false });

  return <Faq title="Sobre Jormenda" description="Cómo funciona, cuánto cuesta y cómo se corrige una marca." items={getProductQuestions(pricing)} />;
};
