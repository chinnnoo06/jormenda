import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Duo } from '@/components/landing/sections/Duo';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { Rows } from '@/components/landing/sections/Rows';
import { ScrollStory } from '@/components/landing/sections/ScrollStory';
import { SizeCards } from '@/components/landing/sizes/SizeCards';
import { SOURCE_STPS } from '@/utils/data/landing/law';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';
import { SIZE_COUNT, SIZE_STORY } from '@/utils/data/landing/sizePages';

// `/empresas`
export const SizesPage = () => (
  <>
    <PhotoHero
      eyebrow="Tamaños"
      title="Tu fecha depende de cuántos son"
      text="El registro electrónico se vuelve obligatorio por etapas, según las personas de cada centro de trabajo."
      photo="oficina"
      alt="Hombre en una reunión de trabajo"
      cta={[TRIAL_CTA, TRIAL_HREF]}
      more={['Ver los tamaños', '#tamanos']}
    />
    <Lit>Cinco personas o quinientas: las horas extra se pagan igual. Lo que cambia es cuándo tienes que llevar el registro.</Lit>
    <SizeCards />
    <ScrollStory id="calendario" title="Una fecha para" highlight="cada tamaño" steps={SIZE_STORY} note={SOURCE_STPS} />
    <Duo photo="oficina-dos" alt="Dos personas revisando una computadora portátil" a="Cinco o quinientas" b="Las mismas horas" />
    <Rows
      id="como-se-cuenta"
      layout="center"
      title="Cómo se cuenta"
      text={
        <>
          La cifra que importa es <strong>la de cada centro de trabajo</strong>.
        </>
      }
      items={SIZE_COUNT}
      note={SOURCE_STPS}
    />
    <CtaBreaker title="Empieza antes de tu fecha" />
  </>
);
