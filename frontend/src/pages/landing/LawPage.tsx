import { LawDuties } from '@/components/landing/law/LawDuties';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { DarkBanner } from '@/components/landing/sections/DarkBanner';
import { Lit } from '@/components/landing/sections/Lit';
import { ScrollStory } from '@/components/landing/sections/ScrollStory';
import { Split } from '@/components/landing/sections/Split';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import { WhenTool } from '@/components/landing/sections/WhenTool';
import { SOURCE_LFT } from '@/utils/data/landing/law';
import { LAW_WEEK_STORY } from '@/utils/data/landing/lawPage';

// `/ley`
export const LawPage = () => (
  <>
    <CenterHero
      eyebrow="La ley"
      title="La reforma laboral,"
      highlight="sin jerga"
      text="La Ley Federal del Trabajo ahora pide registrar la jornada de forma electrónica. Esto es lo que cambia, cuándo y para quién."
      cta={['Ver mi fecha', '#cuando']}
      more={['Sirve como prueba', '/sirve-como-prueba']}
    />
    <WhenTool />
    <Lit>La ley no te pide cambiar cómo trabaja tu gente. Te pide que quede escrito cuándo entra, cuándo descansa y cuándo sale.</Lit>
    <LawDuties />
    <ScrollStory
      id="jornada"
      title="La semana baja a"
      highlight="40 horas"
      steps={LAW_WEEK_STORY}
      note={
        <>
          Horas ordinarias por semana y tope de horas extra dobles. {SOURCE_LFT} Transitorios segundo y cuarto.{' '}
          <UnderlineLink href="/horas-extra">Cuánto te cuesta en horas extra</UnderlineLink>
        </>
      }
    />
    <Split
      id="prueba"
      photo="entrega"
      alt="Dos personas confirmando una entrega en una tableta"
      art="deal"
      title="No basta con guardar horas"
      text="El registro electrónico hace prueba plena, la que vale por sí misma, si se acredita que lo acordaron la persona trabajadora y la empleadora. Ese acuerdo se firma aparte."
      points={['En el contrato o en un acuerdo por escrito', 'Con el modelo en Word de Recursos, para adaptarlo con tu abogado']}
      cta={['Así lo resuelve Jormenda', '/sirve-como-prueba']}
    />
    <DarkBanner
      id="multa"
      title="La multa, con la cuenta hecha"
      text="Es un rango para el patrón obligado que no lleve el registro. La autoridad decide el monto."
      note={`Artículo 994, fracción IV Bis, de la Ley Federal del Trabajo. ${SOURCE_LFT} Cuenta: 250 y 5,000 veces la UMA diaria de $117.31 (INEGI), vigente desde el 1 de febrero de 2026. La UMA cambia cada febrero, así que la cifra en pesos también cambiará en 2027.`}
    >
      <p className="flex flex-col gap-4">
        <span className="text-base text-on-brand/80 lg:text-lg">De 250 a 5,000 UMA</span>
        <span className="max-w-xl text-4xl leading-tight font-semibold tracking-tight text-balance tabular-nums lg:text-7xl">$29,327.50 a $586,550.00</span>
      </p>
    </DarkBanner>
    <CtaBreaker title="Prepárate con tiempo. Empieza con Jormenda" />
  </>
);
