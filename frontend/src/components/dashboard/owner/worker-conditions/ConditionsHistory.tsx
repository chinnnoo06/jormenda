import { CONDITION_PERIODS } from '@/utils/data/workers';
import { Badge } from '../../ui/data-display/Badge';
import { Table } from '../../ui/table/Table';
import { TableCell } from '../../ui/table/TableCell';
import { TableHeaderCell } from '../../ui/table/TableHeaderCell';
import { TableRow } from '../../ui/table/TableRow';
import { TableHeader } from '../../ui/table/TableHeader';
import { TableBody } from '../../ui/table/TableBody';

// Historial de periodos de embarazo y lactancia.
export const ConditionsHistory = () => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHeaderCell>Condición</TableHeaderCell>
        <TableHeaderCell>Inicio</TableHeaderCell>
        <TableHeaderCell>Fin</TableHeaderCell>
        <TableHeaderCell>Nota</TableHeaderCell>
        <TableHeaderCell>Estado</TableHeaderCell>
      </TableRow>
    </TableHeader>
    <TableBody>
      {CONDITION_PERIODS.map((period) => (
        <TableRow key={period.id}>
          <TableCell className="font-semibold">{period.type}</TableCell>
          <TableCell>{period.start}</TableCell>
          <TableCell className={period.end ? '' : 'text-secondary'}>{period.end ?? '—'}</TableCell>
          <TableCell wrap className="text-secondary">{period.note || '—'}</TableCell>
          <TableCell>{period.end ? <Badge tone="muted">Terminada</Badge> : <Badge tone="alert">Vigente</Badge>}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);
