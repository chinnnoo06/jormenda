import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { ProfileForm } from '@/components/dashboard/owner/settings/ProfileForm';
import { RequestEmailChangeForm } from '@/components/dashboard/owner/settings/RequestEmailChangeForm';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { CardSkeleton } from '@/components/dashboard/ui/skeletons/CardSkeleton';
import { useGetOwnerProfile } from '@/hooks/user/owner/useGetOwnerProfile';

export const OwnerProfilePage = () => {
  const { data: profile } = useGetOwnerProfile();

  return (
    <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
      {profile === undefined ? (
        <>
          <CardSkeleton fields={3} />
          <CardSkeleton fields={3} />
        </>
      ) : (
        <>
          <Card title="Perfil" description="Así te ve tu gente en la app y en los registros.">
            <ProfileForm profile={profile} />
          </Card>
          <Card title="Correo" description="El correo con el que entras a Jormenda.">
            <RequestEmailChangeForm currentEmail={profile.email} pendingEmail={profile.pendingEmail} />
          </Card>
        </>
      )}
    </SettingsLayout>
  );
};
