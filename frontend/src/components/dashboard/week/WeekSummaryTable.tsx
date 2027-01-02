import { useCardLayout } from '@/hooks/dashboard/useCardLayout';
import type { TSummaryDay } from '@/schemas/workday/daily-summary/daily-summary.schemas';
import type { TWeekSummaryForWorkerResponse } from '@/schemas/workday/daily-summary/daily-summary.response.schemas';
import { cn } from '@/utils/cn';
import { SUMMARY_DAY_FLAG, WORKDAY_KIND } from '@/utils/data/dashboard/dailySummaryLabels';
import { formatLocalWeekDay } from '@/utils/formatDate';
import { formatMinutes } from '@/utils/formatHours';
import { Badge } from '../ui/data-display/Badge';
import { CardField } from '../ui/table/CardField';
import { CARD_BODY, CARD_HEADER, CARD_ITEM, CARD_LIST } from '../ui/table/styles';
import { Table } from '../ui/table/Table';
import { TableBody } from '../ui/table/TableBody';
import { TableCell } from '../ui/table/TableCell';
import { TableFooter } from '../ui/table/TableFooter';
import { TableHeader } from '../ui/table/TableHeader';
import { TableHeaderCell } from '../ui/table/TableHeaderCell';
import { TableRow } from '../ui/table/TableRow';

type TWeekSummaryTableProps = {
  days: TSummaryDay[];
  totals: TWeekSummaryForWorkerResponse['totals'];
  limits: TWeekSummaryForWorkerResponse['limits'];
};

// Un minuto en cero se ve tenue, para que resalte lo que sí tiene horas.
const Minutes = ({ value, strong = false }: { value: number; strong?: boolean }) => (
  <span className={value === 0 ? 'text-secondary' : strong ? 'font-medium' : undefined}>{formatMinutes(value)}</span>
);

// Lo mismo en la tabla y en las tarjetas: las marcas del día y el total contra su tope.
const DayFlags = ({ day }: { day: TSummaryDay }) => (
  <>
    {day.isOpen && <Badge tone={SUMMARY_DAY_FLAG.open.tone}>{SUMMARY_DAY_FLAG.open.label}</Badge>}
    {day.needsReview && <Badge tone={SUMMARY_DAY_FLAG.needsReview.tone}>{SUMMARY_DAY_FLAG.needsReview.label}</Badge>}
    {day.isRestDayWorked && <Badge tone={SUMMARY_DAY_FLAG.restDayWorked.tone}>{SUMMARY_DAY_FLAG.restDayWorked.label}</Badge>}
    {day.incident && <Badge tone="muted">{day.incident.type}</Badge>}
  </>
);

const TotalOfMax = ({ value, max }: { value: number; max: number }) => (
  <>
    <span className="font-medium">{formatMinutes(value)}</span>
    <span className="text-secondary"> / {formatMinutes(max)}</span>
  </>
);

const sumBreaks = (days: TSummaryDay[]) => days.reduce((total, day) => total + day.breakMinutes, 0);

// Debajo de sm: una tarjeta por día (el día y sus horas trabajadas arriba, el desglose abajo) y al final el total de
// la semana contra sus topes (en surface, como el pie de la tabla). Dentro de la Card con flush, así que lleva su padding.
const WeekSummaryCards = ({ days, totals, limits }: TWeekSummaryTableProps) => (
  <ul className={cn(CARD_LIST, 'px-4 pb-4')}>
    {days.map((day) => (
      <li key={day.localDate} className={CARD_ITEM}>
        <div className={CARD_HEADER}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium">{formatLocalWeekDay(day.localDate)}</span>
            <DayFlags day={day} />
          </div>
          <span className="shrink-0"><Minutes value={day.workedMinutes} strong /></span>
        </div>
        <dl className={CARD_BODY}>
          <CardField label="Jornada">
            <span className="text-secondary">{day.workdayKind ? WORKDAY_KIND[day.workdayKind] : '—'}</span>
          </CardField>
          <CardField label="Ordinarias"><Minutes value={day.ordinaryMinutes} /></CardField>
          <CardField label="Extra dobles"><Minutes value={day.doubleOvertimeMinutes} strong /></CardField>
          <CardField label="Extra triples"><Minutes value={day.tripleOvertimeMinutes} strong /></CardField>
          <CardField label="Descansos"><Minutes value={day.breakMinutes} /></CardField>
        </dl>
      </li>
    ))}
    <li className={cn(CARD_ITEM, 'bg-surface')}>
      <div className={CARD_HEADER}>
        <span className="font-medium">Total de la semana</span>
        <span className="shrink-0 font-medium">{formatMinutes(totals.workedMinutes)}</span>
      </div>
      <dl className={CARD_BODY}>
        <CardField label="Ordinarias"><TotalOfMax value={totals.ordinaryMinutes} max={limits.weeklyOrdinaryMaxMinutes} /></CardField>
        <CardField label="Extra dobles"><TotalOfMax value={totals.doubleOvertimeMinutes} max={limits.weeklyDoubleOvertimeMaxMinutes} /></CardField>
        <CardField label="Extra triples"><TotalOfMax value={totals.tripleOvertimeMinutes} max={limits.weeklyTripleOvertimeMaxMinutes} /></CardField>
        <CardField label="Descansos"><span className="font-medium">{formatMinutes(sumBreaks(days))}</span></CardField>
      </dl>
    </li>
  </ul>
);

// Día por día de la semana de la empresa, con los totales contra los topes de la semana. Va a mano (no es DataTable)
// porque lleva el pie con los totales; debajo de sm se ve como tarjetas.
export const WeekSummaryTable = (props: TWeekSummaryTableProps) => {
  const cardLayout = useCardLayout();
  return cardLayout ? <WeekSummaryCards {...props} /> : <WeekSummaryRows {...props} />;
};

const WeekSummaryRows = ({ days, totals, limits }: TWeekSummaryTableProps) => (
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
        <TableRow key={day.localDate}>
          <TableCell>
            <span className="flex items-center gap-2">
              <span className="font-medium">{formatLocalWeekDay(day.localDate)}</span>
              <DayFlags day={day} />
            </span>
          </TableCell>
          <TableCell className="text-secondary">{day.workdayKind ? WORKDAY_KIND[day.workdayKind] : '—'}</TableCell>
          <TableCell align="right"><Minutes value={day.workedMinutes} strong /></TableCell>
          <TableCell align="right"><Minutes value={day.ordinaryMinutes} /></TableCell>
          <TableCell align="right"><Minutes value={day.doubleOvertimeMinutes} strong /></TableCell>
          <TableCell align="right"><Minutes value={day.tripleOvertimeMinutes} strong /></TableCell>
          <TableCell align="right"><Minutes value={day.breakMinutes} /></TableCell>
        </TableRow>
      ))}
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell colSpan={2} className="font-medium">Total de la semana</TableCell>
        <TableCell align="right" className="font-medium">{formatMinutes(totals.workedMinutes)}</TableCell>
        <TableCell align="right">
          <TotalOfMax value={totals.ordinaryMinutes} max={limits.weeklyOrdinaryMaxMinutes} />
        </TableCell>
        <TableCell align="right">
          <TotalOfMax value={totals.doubleOvertimeMinutes} max={limits.weeklyDoubleOvertimeMaxMinutes} />
        </TableCell>
        <TableCell align="right">
          <TotalOfMax value={totals.tripleOvertimeMinutes} max={limits.weeklyTripleOvertimeMaxMinutes} />
        </TableCell>
        <TableCell align="right" className="font-medium">{formatMinutes(sumBreaks(days))}</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
);
