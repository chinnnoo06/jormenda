import type { TIncidentForOwner } from '@/schemas/workday/incident/incident.schemas';
import { INCIDENT_STATUS } from '@/utils/data/dashboard/incidentLabels';
import { formatLocalDate } from '@/utils/formatDate';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Table } from '@/components/dashboard/ui/table/Table';
import { TableBody } from '@/components/dashboard/ui/table/TableBody';
import { TableCell } from '@/components/dashboard/ui/table/TableCell';
import { TableHeader } from '@/components/dashboard/ui/table/TableHeader';
import { TableHeaderCell } from '@/components/dashboard/ui/table/TableHeaderCell';
import { TableRow } from '@/components/dashboard/ui/table/TableRow';
import { VoidIncidentButton } from './void/VoidIncidentButton';

type TIncidentsHistoryProps = {
  workerId: string;
  incidents: TIncidentForOwner[];
};

// No se editan: una incidencia mal capturada se anula y se registra de nuevo.
export const IncidentsHistory = ({ workerId, incidents }: TIncidentsHistoryProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHeaderCell>Tipo</TableHeaderCell>
        <TableHeaderCell>Desde</TableHeaderCell>
        <TableHeaderCell>Hasta</TableHeaderCell>
        <TableHeaderCell>Nota</TableHeaderCell>
        <TableHeaderCell>Registró</TableHeaderCell>
        <TableHeaderCell>Estado</TableHeaderCell>
        <TableHeaderCell>
          <span className="sr-only">Acciones</span>
        </TableHeaderCell>
      </TableRow>
    </TableHeader>
    <TableBody>
      {incidents.map((incident) => (
        <TableRow key={incident.publicId}>
          <TableCell className="font-medium">{incident.incidentType.name}</TableCell>
          <TableCell>{formatLocalDate(incident.startDate)}</TableCell>
          <TableCell>{formatLocalDate(incident.endDate)}</TableCell>
          <TableCell wrap className={incident.note ? undefined : 'text-secondary'}>{incident.note ?? '—'}</TableCell>
          <TableCell>{incident.registeredBy.fullName}</TableCell>
          <TableCell wrap>
            {incident.voidedAt ? (
              <div className="flex flex-col gap-1">
                <Badge tone={INCIDENT_STATUS.voided.tone}>{INCIDENT_STATUS.voided.label}</Badge>
                {incident.voidReason && <span className="text-secondary">{incident.voidReason}</span>}
              </div>
            ) : (
              <Badge tone={INCIDENT_STATUS.current.tone}>{INCIDENT_STATUS.current.label}</Badge>
            )}
          </TableCell>
          <TableCell align="right">{!incident.voidedAt && <VoidIncidentButton workerId={workerId} incident={incident} />}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);
