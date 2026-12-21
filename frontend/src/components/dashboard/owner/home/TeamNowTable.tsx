import type { TWorker } from '@/types/worker';
import type { TWarning } from '@/types/warning';
import { ProgressBar } from '../../ui/feedback/ProgressBar';
import { Badge } from '../../ui/data-display/Badge';
import { Table } from '../../ui/table/Table';
import { TableCell } from '../../ui/table/TableCell';
import { TableHeaderCell } from '../../ui/table/TableHeaderCell';
import { TableRow } from '../../ui/table/TableRow';
import { TableHeader } from '../../ui/table/TableHeader';
import { TableBody } from '../../ui/table/TableBody';
import { WorkerIdentity } from '../../workers/WorkerIdentity';
import { PUNCH_FLAG, WORK_STATE } from '@/utils/data/dashboard/workerLabels';

type TTeamNowTableProps = {
  workers: TWorker[];
  warnings: TWarning[];
};

const toMinutes = (value: string) => {
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
};

// Panel «ahora»: por trabajador, su estado, desde qué hora, horas de hoy contra su límite, avisos y marca.
export const TeamNowTable = ({ workers, warnings }: TTeamNowTableProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHeaderCell>Trabajador</TableHeaderCell>
        <TableHeaderCell>Estado</TableHeaderCell>
        <TableHeaderCell>Desde</TableHeaderCell>
        <TableHeaderCell className="w-56">Horas de hoy</TableHeaderCell>
        <TableHeaderCell>Avisos</TableHeaderCell>
        <TableHeaderCell>Marca</TableHeaderCell>
      </TableRow>
    </TableHeader>
    <TableBody>
      {workers.map((worker) => {
        const ownWarnings = warnings.filter((warning) => warning.workerName === worker.name);
        const progress = (toMinutes(worker.now.hoursToday) / toMinutes(worker.now.dailyLimit)) * 100;
        return (
          <TableRow key={worker.id}>
            <TableCell>
              <WorkerIdentity name={worker.name} initials={worker.initials} detail={worker.position} href={`/empresa/trabajadores/${worker.id}`} />
            </TableCell>
            <TableCell>
              <Badge tone={WORK_STATE[worker.now.state].tone}>{WORK_STATE[worker.now.state].label}</Badge>
            </TableCell>
            <TableCell className={worker.now.since ? '' : 'text-secondary'}>{worker.now.since ?? '—'}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <ProgressBar value={progress} tone={progress >= 85 ? 'alert' : 'ink'} label={`Horas de hoy de ${worker.name}`} className="flex-1" />
                <span className="cifra w-20 text-right text-xs">
                  <span className="font-medium">{worker.now.hoursToday}</span>
                  <span className="text-secondary"> / {worker.now.dailyLimit}</span>
                </span>
              </div>
            </TableCell>
            <TableCell wrap className="min-w-48">
              {ownWarnings.length ? (
                <span className="text-xs font-medium text-warning">{ownWarnings.map((warning) => warning.title).join(' · ')}</span>
              ) : (
                <span className="text-secondary">—</span>
              )}
            </TableCell>
            <TableCell>
              {worker.now.flag ? <Badge tone={PUNCH_FLAG[worker.now.flag].tone}>{PUNCH_FLAG[worker.now.flag].label}</Badge> : <span className="text-secondary">—</span>}
            </TableCell>
          </TableRow>
        );
      })}
    </TableBody>
  </Table>
);
