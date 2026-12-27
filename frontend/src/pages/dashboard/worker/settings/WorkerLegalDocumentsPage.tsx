import { WORKER_SETTINGS_DESCRIPTION, WORKER_SETTINGS_NAV, WORKER_SETTINGS_TITLE } from '@/utils/data/dashboard/navigation';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { CardSkeleton } from '@/components/dashboard/ui/skeletons/CardSkeleton';
import { SettingsLayout } from '@/components/dashboard/settings/SettingsLayout';
import { LegalDocumentsList } from '@/components/dashboard/settings/LegalDocumentsList';
import { useGetWorkerLegalAcceptances } from '@/hooks/legal/useGetWorkerLegalAcceptances';
import { OfflineUnavailable } from '@/components/dashboard/worker/offline/OfflineUnavailable';

// /trabajador/ajustes/documentos — solo su aviso de privacidad (el trabajador no acepta términos).
export const WorkerLegalDocumentsPage = () => {
  const { data: acceptances, fetchStatus } = useGetWorkerLegalAcceptances();

  return (
    <SettingsLayout title={WORKER_SETTINGS_TITLE} description={WORKER_SETTINGS_DESCRIPTION} nav={WORKER_SETTINGS_NAV}>
      {acceptances ? (
        <Card title="Documentos legales" description="La versión que aceptaste y cuándo. Puedes volver a leerla cuando quieras.">
          <LegalDocumentsList documents={[{ title: 'Aviso de privacidad', href: '/aviso-de-privacidad#trabajadores', ...acceptances.privacyNotice }]} />
        </Card>
      ) : fetchStatus === 'paused' ? (
        <OfflineUnavailable />
      ) : (
        <CardSkeleton fields={1} />
      )}
    </SettingsLayout>
  );
};
