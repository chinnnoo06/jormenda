import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';
import type { TWorkerProfile } from '@/schemas/user/worker/worker.schemas';
import { ageOn } from '@/utils/age';
import { getUploadUrl } from '@/utils/files';
import { formatLocalDate, todayIn } from '@/utils/formatDate';
import { getInitials } from '@/utils/dashboard/initials';
import { Avatar } from '@/components/dashboard/ui/data-display/Avatar';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { InfoList } from '@/components/dashboard/ui/data-display/InfoList';

export const WorkerProfileCard = ({ profile }: { profile: TWorkerProfile }) => {
  const { data: session } = useGetWorkerMe();
  const age = session ? ageOn(profile.birthDate, todayIn(session.company.timeZone)) : null;

  return (
    <Card title="Perfil" description="Tus datos los registra tu patrón. Si algo está mal, pídele que lo corrija.">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <Avatar initials={getInitials(profile.fullName)} src={getUploadUrl('workers', profile.avatar)} alt={profile.fullName} size="lg" />
          <div className="flex min-w-0 flex-col gap-1">
            <p className="truncate text-xs font-medium text-main lg:text-sm">{profile.fullName}</p>
            <p className="truncate text-xs text-secondary lg:text-sm">@{profile.username}</p>
          </div>
        </div>
        <InfoList
          items={[
            { label: 'CURP', value: profile.curp },
            { label: 'Fecha de nacimiento', value: `${formatLocalDate(profile.birthDate)}${age !== null ? ` · ${age} años` : ''}` },
            { label: 'Teléfono', value: profile.phone ?? '—' },
            { label: 'Correo', value: profile.email ?? '—' },
          ]}
        />
      </div>
    </Card>
  );
};
