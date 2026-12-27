import type { TIncidentForWorker } from '@/schemas/workday/incident/incident.schemas';
import { formatLocalDate } from '@/utils/formatDate';
import { Card } from '@/components/dashboard/ui/data-display/Card';

// Las incidencias que registró su patrón (vacaciones, incapacidad, permiso…) en las fechas del historial: justifican
// días sin marcas, así que esos días no salen en las tarjetas de marcas.
export const MyIncidentsCard = ({ incidents }: { incidents: TIncidentForWorker[] }) => (
  <Card title="Tus incidencias en estas fechas" description="Las registra tu patrón. Justifican los días en que no marcaste." flush>
    <ul className="flex flex-col divide-y divide-line">
      {incidents.map((incident) => (
        <li key={incident.publicId} className="flex flex-col gap-1 px-4 py-4 text-xs lg:px-6 lg:text-sm">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <span className="font-medium">{incident.incidentType.name}</span>
            <span className="tabular-nums text-secondary">
              {incident.startDate === incident.endDate
                ? formatLocalDate(incident.startDate)
                : `${formatLocalDate(incident.startDate)} al ${formatLocalDate(incident.endDate)}`}
            </span>
          </div>
          {incident.note && <p className="text-secondary">{incident.note}</p>}
        </li>
      ))}
    </ul>
  </Card>
);
