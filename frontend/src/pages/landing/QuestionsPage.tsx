import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Faq } from '@/components/landing/sections/Faq';
import { QUESTIONS_LAW, QUESTIONS_PRODUCT } from '@/utils/data/landing/questions';

// `/preguntas`
export function QuestionsPage() {
  return (
    <>
      <CenterHero eyebrow="Preguntas frecuentes" title="Dudas comunes," mark="respuestas cortas" text="Si la tuya no está aquí, escríbenos." cta={['Escríbenos', '/contacto']} />
      <Faq title="Sobre Jormenda" items={QUESTIONS_PRODUCT} />
      <Faq id="ley" title="Sobre la ley" items={QUESTIONS_LAW} />
      <CtaBreaker />
    </>
  );
}
