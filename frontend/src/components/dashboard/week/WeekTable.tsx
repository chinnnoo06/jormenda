import type { TWeekDay } from '@/types/punch';
import { Badge } from '../ui/data-display/Badge';
import { Table } from '../ui/table/Table';
import { TableCell } from '../ui/table/TableCell';
import { TableHeaderCell } from '../ui/table/TableHeaderCell';
import { TableRow } from '../ui/table/TableRow';
import { TableHeader } from '../ui/table/TableHeader';
import { TableBody } from '../ui/table/TableBody';
import { TableFooter } from '../ui/table/TableFooter';

type TWeekTableProps = {
  days: TWeekDay[];
  totals: { ordinary: string; double: string; triple: string; breaks: string; worked: string };
  limits?: { ordinary: string; double: string };
};

// Tabla día por día de la semana de un trabajador, con totales contra los topes.
export const WeekTable = ({ days, totals, limits }: TWeekTableProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHeaderCell>Día</TableHeaderCell>
        <TableHeaderCell>Jornada</TableHeaderCell>
        <TableHeaderCell align="right">Trabajadas</TableHeaderCell>
        <TableHeaderCell align="right">Ordinarias</TableHeaderCell>
        <TableHeaderCell align="right">Extra dobles</TableHeaderCell>
        <TableHeaderCell align="right">Extra triples</TableHeaderCell>
        <TableHeaderCell align="right">Descansos</TableHeaderCell>
      </TableRow>
    </TableHeader>
    <TableBody>
      {days.map((day) => (
        <TableRow key={day.date}>
          <TableCell>
            <span className="font-semibold text-foreground">{day.day}</span> <span className="text-secondary">{day.date}</span>
            {day.isRestDay && <span className="ml-2.5 text-xs text-secondary">Descanso</span>}
          </TableCell>
          <TableCell>
            {day.toReview ? <Badge tone="alert">A revisar</Badge> : <span className="text-secondary">{day.dayType}</span>}
          </TableCell>
          <TableCell align="right" className="font-semibold">{day.worked}</TableCell>
          <TableCell align="right">{day.ordinary}</TableCell>
          <TableCell align="right" className={day.double !== '0:00' && day.double !== '—' ? 'font-semibold' : 'text-secondary'}>{day.double}</TableCell>
          <TableCell align="right" className={day.triple !== '0:00' && day.triple !== '—' ? 'font-semibold text-warning' : 'text-secondary'}>{day.triple}</TableCell>
          <TableCell align="right" className="text-secondary">{day.breaks}</TableCell>
        </TableRow>
      ))}
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell colSpan={2}>Total de la semana</TableCell>
        <TableCell align="right">{totals.worked}</TableCell>
        <TableCell align="right">{totals.ordinary}{limits && <span className="font-normal text-secondary"> / {limits.ordinary}</span>}</TableCell>
        <TableCell align="right">{totals.double}{limits && <span className="font-normal text-secondary"> / {limits.double}</span>}</TableCell>
        <TableCell align="right">{totals.triple}</TableCell>
        <TableCell align="right">{totals.breaks}</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
);
