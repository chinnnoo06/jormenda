import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Compare } from '@/components/landing/sections/Compare';
import { Rows } from '@/components/landing/sections/Rows';
import { cn } from '@/utils/cn';
import { RECORD_ROWS, RECORD_SAMPLE } from '@/utils/data/landing/recordFormat';

// `/recursos/formato-de-registro`
export function RecordFormatPage() {
  return (
    <>
      <CenterHero eyebrow="Formato" title="Formato de registro" mark="en Excel" text="Un mes por persona. Escribes las horas y la hoja suma el total." cta={['Descargar en Excel', '/landing/recursos/formato-registro-jornada.xlsx']}>
        <div className="mx-auto mt-11 max-w-310 overflow-hidden rounded-landing-card-sm bg-card p-4 md:mt-20 md:rounded-landing-card md:p-12.5">
          <table className="w-full text-left text-[min(14px,3.3vw)] md:text-[20px]">
            <caption className="sr-only">Ejemplo de una semana llena</caption>
            <thead><tr className="text-secondary">{['Día', 'Entrada', 'Pausa', 'Regreso', 'Salida', 'Horas'].map((h) => <th key={h} scope="col" className="pb-3 font-medium md:pb-5">{h}</th>)}</tr></thead>
            <tbody>{RECORD_SAMPLE.map((r) => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className={cn('py-3.5 whitespace-nowrap tabular-nums md:py-5.5', i === 5 && 'font-semibold text-brand', i === 0 && 'font-semibold')}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </CenterHero>
      <Rows
        title="Cómo llenarlo"
        items={RECORD_ROWS}
      />
      <Compare title="Hasta dónde llega una hoja" no={['Con la hoja', ['Se puede cambiar sin que nadie lo note', 'Cada quien guarda su versión', 'No sustituye el registro electrónico cuando sea obligatorio para ti']]} yes={['Con Jormenda', ['Cada cambio guarda quién, cuándo y por qué', 'Los dos ven las mismas horas', 'La fecha y la hora se ponen solas']]} />
      <ResourceCards skip="/recursos/formato-de-registro" title="Más recursos" />
      <CtaBreaker />
    </>
  );
}
