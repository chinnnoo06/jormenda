import type { TWorkerProfile } from '@/schemas/user/worker/worker.schemas';
import { formatLocalDate } from '@/utils/formatDate';
import { getWeekDayLabel } from '@/utils/dashboard/weekStart';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { InfoList } from '@/components/dashboard/ui/data-display/InfoList';

export const WorkerJobCard = ({ profile }: { profile: TWorkerProfile }) => (
  <Card title="Trabajo" description="Tu puesto, tu horario y tu fecha de alta.">
    <InfoList
      items={[
        { label: 'Número de empleado', value: profile.employeeNumber ?? '—' },
        { label: 'Puesto', value: profile.position },
        { label: 'Horario', value: profile.startTime && profile.endTime ? `${profile.startTime.slice(0, 5)} a ${profile.endTime.slice(0, 5)}` : 'Sin horario fijo' },
        { label: 'Día de descanso', value: getWeekDayLabel(profile.restDay) },
        { label: 'Fecha de alta', value: formatLocalDate(profile.hireDate) },
      ]}
    />
  </Card>
);
