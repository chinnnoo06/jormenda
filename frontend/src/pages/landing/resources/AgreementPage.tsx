import { AgreementPreview } from '@/components/landing/resources/agreement/AgreementPreview';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Faq } from '@/components/landing/sections/Faq';
import { Rows } from '@/components/landing/sections/Rows';
import { Split } from '@/components/landing/sections/Split';
import { Statement } from '@/components/landing/sections/Statement';
import { AGREEMENT_FAQ, AGREEMENT_ROWS, AGREEMENT_STEPS } from '@/utils/data/landing/agreement';

// `/recursos/acuerdo-de-registro`
export const AgreementPage = () => (
  <>
    <CenterHero
      eyebrow="Formato"
      title="El acuerdo que hace"
      highlight="valer el registro"
      text="El registro electrónico hace prueba plena si se acredita que lo acordaron las dos partes. Este modelo en Word es un punto de partida para ponerlo por escrito."
      cta={['Descargar en Word', '/landing/recursos/acuerdo-registro-jornada.docx']}
      more={['Qué dice', '#clausulas']}
    >
      <AgreementPreview />
    </CenterHero>
    <Rows
      id="clausulas"
      title="Qué dice cada cláusula"
      text={
        <>
          Ocho cláusulas cortas, con <strong>lo que piden las reglas de la STPS</strong>.
        </>
      }
      items={AGREEMENT_ROWS}
      note="Es un ejemplo general basado en el artículo 132, fracción XXXIV, de la Ley Federal del Trabajo y en las disposiciones de la STPS (DOF, 16 de diciembre de 2026). No sustituye la asesoría de un abogado."
    />
    <Statement id="prueba" title="El registro hace prueba plena cuando" highlight="lo acuerdan los dos" text="La persona trabajadora y la empresa. Un acuerdo firmado por ambas es la forma más clara de demostrarlo." />
    <Rows
      id="como-usarlo"
      title="Cómo usarlo"
      text={
        <>
          Cuatro pasos, <strong>con cada persona</strong>: las que entran y las que ya trabajan contigo.
        </>
      }
      items={AGREEMENT_STEPS}
    />
    <Split
      id="jormenda"
      photo="platica"
      alt="Encargada conversando con un trabajador"
      art="deal"
      title="Jormenda hace lo que el acuerdo dice"
      text="Si eliges Jormenda como tu sistema, cada cláusula ya tiene cómo cumplirse."
      points={[
        'La hora la pone el sistema y cada persona entra con su propio usuario',
        'Cada quien consulta su historial y pide correcciones desde su celular',
        'Una corrección nunca borra el dato original, y un desacuerdo queda anotado',
        'Los registros salen en PDF, Excel y CSV cuando te los pidan',
      ]}
      cta={['Sirve como prueba', '/sirve-como-prueba']}
    />
    <Faq title="Dudas sobre el acuerdo" items={AGREEMENT_FAQ} />
    <ResourceCards skip="/recursos/acuerdo-de-registro" title="Más recursos" />
    <CtaBreaker title="Un registro que los dos pueden revisar" />
  </>
);
