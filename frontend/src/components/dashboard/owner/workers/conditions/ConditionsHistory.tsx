import type { TWorkerConditionInList } from '@/schemas/user/worker/condition/condition.response.schemas';
import { CONDITION, CONDITION_STATUS, LACTATION_MODALITY } from '@/utils/data/dashboard/workerLabels';
import { formatLocalDate } from '@/utils/formatDate';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Table } from '@/components/dashboard/ui/table/Table';
import { TableBody } from '@/components/dashboard/ui/table/TableBody';
import { TableCell } from '@/components/dashboard/ui/table/TableCell';
import { TableHeader } from '@/components/dashboard/ui/table/TableHeader';
import { TableHeaderCell } from '@/components/dashboard/ui/table/TableHeaderCell';
import { TableRow } from '@/components/dashboard/ui/table/TableRow';

// Periodos de embarazo y lactancia, del más reciente al más antiguo. El inicio nunca es futuro: la que no está vigente ya terminó.
export const ConditionsHistory = ({ conditions }: { conditions: TWorkerConditionInList[] }) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHeaderCell>Condición</TableHeaderCell>
        <TableHeaderCell>Modalidad</TableHeaderCell>
        <TableHeaderCell>Desde</TableHeaderCell>
        <TableHeaderCell>Hasta</TableHeaderCell>
        <TableHeaderCell>Estado</TableHeaderCell>
      </TableRow>
    </TableHeader>
    <TableBody>
      {conditions.map((condition) => {
        const status = CONDITION_STATUS[condition.isCurrent ? 'current' : 'ended'];

        return (
          <TableRow key={condition.startDate}>
            <TableCell className="font-medium">{CONDITION[condition.type]}</TableCell>
            <TableCell className={condition.modality ? undefined : 'text-secondary'}>{condition.modality ? LACTATION_MODALITY[condition.modality] : '—'}</TableCell>
            <TableCell>{formatLocalDate(condition.startDate)}</TableCell>
            <TableCell className={condition.endDate ? undefined : 'text-secondary'}>{condition.endDate ? formatLocalDate(condition.endDate) : 'Sin fecha de fin'}</TableCell>
            <TableCell><Badge tone={status.tone}>{status.label}</Badge></TableCell>
          </TableRow>
        );
      })}
    </TableBody>
  </Table>
);
