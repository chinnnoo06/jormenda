import { ProductFaq } from '@/components/landing/questions/ProductFaq';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Faq } from '@/components/landing/sections/Faq';
import { QUESTIONS_LAW } from '@/utils/data/landing/questions';

// `/preguntas`
export const QuestionsPage = () => (
  <>
    <CenterHero eyebrow="Preguntas frecuentes" title="Dudas comunes," highlight="respuestas cortas" text="Si la tuya no está aquí, escríbenos." cta={['Escríbenos', '/contacto']} />
    <ProductFaq />
    <Faq id="ley" title="Sobre la ley" description="A quién obliga el registro, desde cuándo y qué pasa si no lo llevas." items={QUESTIONS_LAW} />
    <CtaBreaker />
  </>
);
