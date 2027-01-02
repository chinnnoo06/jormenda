import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { StpsData } from '@/components/landing/resources/stps-guide/StpsData';
import { StpsExempt } from '@/components/landing/resources/stps-guide/StpsExempt';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Faq } from '@/components/landing/sections/Faq';
import { Rows } from '@/components/landing/sections/Rows';
import { Statement } from '@/components/landing/sections/Statement';
import { Split } from '@/components/landing/sections/Split';
import { WhenTool } from '@/components/landing/sections/WhenTool';
import { STPS_FAQ, STPS_ROWS } from '@/utils/data/landing/stpsGuide';

// `/recursos/guia-stps`
export const StpsGuidePage = () => (
  <>
    <CenterHero
      eyebrow="Guía"
      title="Las reglas de la STPS,"
      highlight="explicadas"
      text="El 16 de diciembre de 2026 se publicaron las reglas del registro electrónico de la jornada. Esto es lo que piden, en palabras sencillas."
      cta={['Ver los datos que pide', '#datos']}
      more={['¿Quién queda fuera?', '#excepciones']}
    />
    <WhenTool />
    <StpsData />
    <Rows id="sistema" title="Qué debe tener el sistema" text={
        <>
          Cada empresa elige el suyo. No se exige una marca ni un aparato, <strong>pero sí esto</strong>.
        </>
      } items={STPS_ROWS} note="Disposiciones Séptima, Octava y Novena." />
    <Statement id="plazo" title="Cada persona tiene" highlight="15 días" trail="para pedir una corrección" text="Contados desde el día del registro (disposición Sexta). En Jormenda la pide desde su celular, en su historial." />
    <Split
      id="consulta"
      photo="celular-pareja"
      alt="Dos personas revisando juntas un celular"
      art="correction"
      title="El trabajador puede revisar sus horas"
      text="Tiene derecho a consultar sus registros y a pedir que se aclare o corrija un error."
      points={['Puede pedirlo dentro de los 15 días siguientes al registro', 'La empresa debe capacitar a todos para usar el sistema', 'Los contratos se adecuan para incluir el registro']}
      cta={['Descargar un acuerdo modelo', '/recursos/acuerdo-de-registro']}
    />
    <StpsExempt />
    <Faq title="Dudas sobre las reglas" description="Lo que más se pregunta de las disposiciones." items={STPS_FAQ} />
    <p className="mx-auto mt-8 w-full max-w-[1600px] px-4 text-sm text-secondary lg:px-8 lg:text-base">
      Fuente: disposiciones de carácter general de la STPS sobre el Registro Electrónico de la Jornada Laboral, DOF, 16 de diciembre de 2026. Es un resumen y no sustituye el texto oficial ni la asesoría de un abogado.
    </p>
    <ResourceCards skip="/recursos/guia-stps" title="Más recursos" />
    <CtaBreaker title="Prepárate con tiempo. Empieza con Jormenda" />
  </>
);
