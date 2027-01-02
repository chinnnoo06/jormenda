import { BigNumbers } from '@/components/landing/sections/BigNumbers';
import { BleedPhoto } from '@/components/landing/sections/BleedPhoto';
import { Compare } from '@/components/landing/sections/Compare';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { DarkBanner } from '@/components/landing/sections/DarkBanner';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoBand } from '@/components/landing/sections/PhotoBand';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { Split } from '@/components/landing/sections/Split';
import { SOURCE_LFT } from '@/utils/data/landing/law';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';
import { PROOF_FAQ, PROOF_NUMBERS } from '@/utils/data/landing/proof';

// `/sirve-como-prueba`
export const ProofPage = () => (
  <>
    <PhotoHero
      eyebrow="Sirve como prueba"
      title="Un registro que se puede demostrar"
      text="La ley le da valor de prueba plena al registro electrónico si se acredita que lo acordaron las dos partes. El acuerdo se firma; Jormenda guarda todo lo que pasa después."
      photo="platica"
      alt="Encargada conversando con un trabajador"
      cta={[TRIAL_CTA, TRIAL_HREF]}
      more={['Qué dice la ley', '/ley#prueba']}
      art="deal"
    />
    <Lit>Una hora en una hoja se puede cambiar sin que nadie lo note. Aquí no: queda escrito quién la cambió, cuándo, por qué y qué respondió el trabajador.</Lit>
    <BleedPhoto
      id="acuerdo"
      photo="tabla-registro"
      alt="Persona firmando una hoja sobre una mesa"
      art="report"
      title="El acuerdo va"
      highlight="por escrito"
      text={
        <>
          <strong>Hay que poder mostrar que los dos aceptaron cómo se registra la jornada.</strong> Eso se firma con cada persona, en su contrato o en un
          acuerdo aparte.
        </>
      }
      points={['Un modelo en Word para adaptarlo con tu abogado', 'Jormenda no reemplaza esa firma: guarda el registro de cada día']}
      cta={['Ver el modelo de acuerdo', '/recursos/acuerdo-de-registro']}
    />
    <BigNumbers
      id="respaldo"
      title="Lo que respalda cada hora"
      text={
        <>
          Cuatro cifras que <strong>no dependen de la memoria</strong> de nadie.
        </>
      }
      items={PROOF_NUMBERS}
    />
    <Split
      id="correcciones"
      flip
      photo="cocina-pase"
      alt="Cocineros trabajando en la línea de una cocina"
      art="correction"
      title="Las correcciones se responden"
      text="Todos nos equivocamos al marcar. Tú corriges con un motivo y el trabajador acepta o impugna el cambio."
      points={['La hora original se queda a la vista', 'Si no está de acuerdo, la marca «en desacuerdo» no se puede esconder']}
    />
    <PhotoBand
      id="bitacora"
      photo="obra-equipo"
      alt="Trabajadores con casco y chaleco reunidos"
      art="log"
      title="Nada se borra, todo se responde"
      text="Cada cambio entra a la bitácora con quién lo hizo, cuándo, por qué y qué respondió el trabajador. La hora original nunca desaparece."
    />
    <DarkBanner
      id="reporte"
      title="Listo cuando te lo pidan"
      text="El registro sale por persona y por fecha, en PDF, Excel o CSV, con tu empresa identificada y cada corrección junto a su hora."
      cta={['Ver la demo', '/demo']}
      art="folder"
    />
    <Compare
      id="alcance"
      title="Un registro firme empieza por hablar claro"
      text={
        <>
          Jormenda te ayuda a tener evidencia. <strong>Quien decide es la autoridad.</strong>
        </>
      }
      no={['Lo que no te prometemos', ['Que ganarás un juicio', 'Que con una app ya cumples con todo', 'Un sello oficial: la STPS publicó reglas, no una lista de aplicaciones', 'Vigilar a tu gente']]}
      yes={['Lo que sí hace Jormenda', ['Reúne mejor evidencia que una hoja sin firmar', 'Documenta la jornada de cada persona', 'Muestra las mismas horas a las dos partes', 'Deja constancia de cada acuerdo y desacuerdo']]}
      note={SOURCE_LFT}
    />
    <Faq title="Dudas sobre la prueba" description="Qué es la prueba plena, qué pasa con un desacuerdo y cuánto se guardan los registros." items={PROOF_FAQ} />
    <CtaBreaker title="Empieza hoy el registro que se puede demostrar" />
  </>
);
