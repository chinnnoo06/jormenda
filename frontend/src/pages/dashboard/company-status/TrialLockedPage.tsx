import { Navigate } from 'react-router';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { ContactCard } from '@/components/dashboard/company-status/ContactCard';
import { ReviewTimeline } from '@/components/dashboard/owner/activation/ReviewTimeline';
import { SubmitCompanyForm } from '@/components/dashboard/owner/activation/submit/SubmitCompanyForm';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { FormSkeleton } from '@/components/dashboard/ui/skeletons/FormSkeleton';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import { useGetCompanyForOwner } from '@/hooks/company/useGetCompanyForOwner';
import { useGetCompanyFormCatalog } from '@/hooks/catalog/useGetCompanyFormCatalog';

// /empresa/bloqueada: terminó la prueba y su plazo de solo consulta sin un pago registrado. Reemplaza el panel; los datos se conservan.
// Desde aquí activa la cuenta (o la corrige tras un rechazo) y, ya aprobada, contrata por WhatsApp.
export const TrialLockedPage = () => {
  const { data: session, isPending } = useGetOwnerMe();
  const validationStatus = session?.company.validationStatus;
  const needsForm = validationStatus === 'not_submitted' || validationStatus === 'rejected';

  const { data: company } = useGetCompanyForOwner({ enabled: needsForm });
  const { data: catalog } = useGetCompanyFormCatalog({ enabled: needsForm });

  if (isPending) return <Spinner label="Cargando…" />;
  if (!session) return <Navigate to="/iniciar-sesion?rol=dueno" replace />;
  if (session.company.isSuspended) return <Navigate to="/empresa/suspendida" replace />;
  if (session.company.serviceStatus !== 'trial_locked') return <Navigate to="/empresa" replace />;

  const companyName = <strong className="font-medium text-main">{session.company.tradeName}</strong>;

  return (
    <>
      <AuthHeading
        title="Terminó tu prueba gratis"
        before={<Badge tone="alert">Cuenta bloqueada</Badge>}
        description={<>Los registros de {companyName} se conservan completos. Contrata para que tú y tu gente vuelvan a usar Jormenda.</>}
      />
      {needsForm &&
        (!company || !catalog ? (
          <FormSkeleton fields={5} />
        ) : (
          <>
            {validationStatus === 'rejected' && <Notice title="Necesitamos que corrijas tus datos">{session.company.rejectionReason ?? 'Escríbenos por WhatsApp y te explicamos.'}</Notice>}
            <SubmitCompanyForm company={company} states={catalog.states} />
          </>
        ))}
      {validationStatus === 'pending' && <ReviewTimeline step="review" />}
      {validationStatus === 'approved' && <ReviewTimeline step="pay" />}
      <ContactCard
        title={validationStatus === 'approved' ? 'Contrata por WhatsApp' : '¿Dudas o tienes prisa?'}
        text={validationStatus === 'approved' ? 'Dinos cuántos lugares necesitas y si pagas mensual o anual. En cuanto llegue tu pago, reactivamos tu cuenta.' : 'Escríbenos y lo revisamos contigo. Respondemos de lunes a sábado, de 9:00 a 19:00.'}
      />
    </>
  );
};
