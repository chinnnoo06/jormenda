import { cn } from '@/utils/cn';
import { RECORD_SAMPLE } from '@/utils/data/landing/recordFormat';

const COLUMNS = ['Día', 'Entrada', 'Inicio de pausa', 'Fin de pausa', 'Salida', 'Horas'];

// Una semana llena del formato, como pieza de la portada. Las horas siguen la regla de la hoja: la pausa de una hora o menos no se resta.
export const RecordSample = () => (
  <div className="mx-auto flex max-w-5xl flex-col gap-4 rounded-3xl bg-card p-4 lg:p-12">
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full text-left text-sm tabular-nums lg:text-lg">
        <caption className="sr-only">Ejemplo de una semana llena del formato de registro</caption>
        <thead>
          <tr className="text-secondary">
            {COLUMNS.map((column) => (
              <th key={column} scope="col" className="pr-4 pb-4 font-medium last:pr-0">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {RECORD_SAMPLE.map((row) => (
            <tr key={row[0]} className="border-t border-line">
              {row.map((cell, index) => (
                <td key={index} className={cn('py-4 pr-4 whitespace-nowrap last:pr-0', index === 0 && 'font-semibold', index === row.length - 1 && 'font-semibold text-brand')}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="text-sm text-secondary lg:text-base">De lunes a jueves la pausa dura una hora o menos y cuenta como trabajada. El viernes pasó de una hora, así que se resta.</p>
  </div>
);
