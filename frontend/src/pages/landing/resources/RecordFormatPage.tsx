import { RecordSample } from '@/components/landing/resources/record-format/RecordSample';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Compare } from '@/components/landing/sections/Compare';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Faq } from '@/components/landing/sections/Faq';
import { Rows } from '@/components/landing/sections/Rows';
import { Statement } from '@/components/landing/sections/Statement';
import { RECORD_FAQ, RECORD_ROWS } from '@/utils/data/landing/recordFormat';

// `/recursos/formato-de-registro`
export const RecordFormatPage = () => (
  <>
    <CenterHero
      eyebrow="Formato"
      title="Formato de registro"
      highlight="en Excel"
      text="Un mes por persona. Escribes la entrada, la pausa y la salida, y la hoja suma las horas de cada día y del mes."
      cta={['Descargar en Excel', '/landing/recursos/formato-registro-jornada.xlsx']}
      more={['Cómo llenarlo', '#como-llenarlo']}
    >
      <RecordSample />
    </CenterHero>
    <Statement id="pausa" title="Una pausa de una hora o menos" highlight="cuenta como trabajada" text="Es parte de la jornada y se paga (artículo 63 y jurisprudencia). La hoja ya hace la cuenta así: solo resta la pausa que pasa de una hora." />
    <Rows id="como-llenarlo" title="Cómo llenarlo"
      text={
        <>
          Cinco reglas para que la hoja <strong>sirva si algún día hay que aclarar algo</strong>.
        </>
      }
      items={RECORD_ROWS} note="La regla de la pausa sale del artículo 63 de la Ley Federal del Trabajo y de la jurisprudencia: una pausa de hasta una hora forma parte de la jornada." />
    <Compare
      title="Hasta dónde llega una hoja"
      text={
        <>
          Sirve para empezar, pero <strong>no guarda quién cambió qué</strong>.
        </>
      }
      no={['Con la hoja', ['Se puede cambiar sin que nadie lo note', 'Cada quien guarda su versión', 'Las horas extra las cuentas tú', 'No sustituye el registro electrónico cuando sea obligatorio para ti']]}
      yes={['Con Jormenda', ['Cada cambio guarda quién, cuándo y por qué', 'Los dos ven las mismas horas', 'La fecha y la hora se ponen solas', 'Calcula las dobles y las triples de cada semana']]}
    />
    <Faq title="Dudas sobre el formato" items={RECORD_FAQ} />
    <ResourceCards skip="/recursos/formato-de-registro" title="Más recursos" />
    <CtaBreaker title="Deja la hoja y registra desde el celular" />
  </>
);
