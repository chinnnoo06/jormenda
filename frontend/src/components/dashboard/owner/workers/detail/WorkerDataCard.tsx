import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { ageOn } from '@/utils/age';
import { formatLocalDate, todayIn } from '@/utils/formatDate';
import { getWeekDayLabel } from '@/utils/dashboard/weekStart';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { InfoList } from '@/components/dashboard/ui/data-display/InfoList';

export const WorkerDataCard = ({ worker }: { worker: TWorkerForOwner }) => {
  const { data: session } = useGetOwnerMe();
  const age = session ? ageOn(worker.birthDate, todayIn(session.company.timeZone)) : null;

  return (
    <Card className="min-w-0 lg:w-4/7" title="Datos" description="Lo que capturaste al darlo de alta. Para cambiarlo, usa «Editar».">
      <InfoList
        items={[
          { label: 'Usuario', value: worker.username },
          { label: 'Número de empleado', value: worker.employeeNumber ?? '—' },
          { label: 'CURP', value: worker.curp },
          { label: 'Fecha de nacimiento', value: `${formatLocalDate(worker.birthDate)}${age !== null ? ` · ${age} años` : ''}` },
          { label: 'Teléfono', value: worker.phone ?? '—' },
          { label: 'Correo', value: worker.email ?? '—' },
          { label: 'Puesto', value: worker.position },
          { label: 'Horario', value: worker.startTime && worker.endTime ? `${worker.startTime.slice(0, 5)} a ${worker.endTime.slice(0, 5)}` : 'Sin horario fijo' },
          { label: 'Día de descanso', value: getWeekDayLabel(worker.restDay) },
          { label: 'Fecha de alta', value: formatLocalDate(worker.hireDate) },
          ...(worker.terminationDate ? [{ label: 'Fecha de baja', value: formatLocalDate(worker.terminationDate) }] : []),
        ]}
      />
    </Card>
  );
};
