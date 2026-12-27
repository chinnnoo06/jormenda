import { OWNER_SETTINGS_DESCRIPTION, OWNER_SETTINGS_NAV, OWNER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { CardSkeleton } from '@/components/dashboard/ui/skeletons/CardSkeleton';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { LegalDocumentsList } from '@/components/dashboard/settings/LegalDocumentsList';
import { useGetOwnerLegalAcceptances } from '@/hooks/legal/useGetOwnerLegalAcceptances';

export const OwnerLegalDocumentsPage = () => {
  const { data: acceptances } = useGetOwnerLegalAcceptances();

  return (
    <SettingsLayout title={OWNER_SETTINGS_TITLE} description={OWNER_SETTINGS_DESCRIPTION} nav={OWNER_SETTINGS_NAV}>
      {acceptances ? (
        <Card title="Documentos legales" description="Las versiones que aceptaste y cuándo. Puedes volver a leerlas cuando quieras.">
          <LegalDocumentsList
            documents={[
              { title: 'Términos y condiciones', href: '/terminos', ...acceptances.terms },
              { title: 'Aviso de privacidad', href: '/aviso-de-privacidad#duenos', ...acceptances.privacyNotice },
            ]}
          />
        </Card>
      ) : (
        <CardSkeleton fields={2} />
      )}
    </SettingsLayout>
  );
};
