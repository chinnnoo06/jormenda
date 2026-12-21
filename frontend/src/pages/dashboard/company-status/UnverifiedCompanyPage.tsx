import { Navigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { HiOutlineExclamationTriangle } from 'react-icons/hi2';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { ContactCard } from '@/components/dashboard/company-status/ContactCard';
import { RejectedCompanyForm } from '@/components/dashboard/company-status/RejectedCompanyForm';
import { ReviewTimeline } from '@/components/dashboard/company-status/ReviewTimeline';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import { useGetCompanyForOwner } from '@/hooks/company/useGetCompanyForOwner';
import { useGetCompanyFormCatalog } from '@/hooks/catalog/useGetCompanyFormCatalog';

export const UnverifiedCompanyPage = () => {
  const queryClient = useQueryClient();
  const { data: session, isPending } = useGetOwnerMe();
  
  // Los datos para corregir solo se piden si la empresa está rechazada.
  const rejected = session?.company.validationStatus === 'rejected' && !session.company.isSuspended;

  const { data: company } = useGetCompanyForOwner({ enabled: rejected });
  const { data: catalog } = useGetCompanyFormCatalog({ enabled: rejected });

  if (isPending) return <Spinner label="Cargando…" />;
  if (!session) return <Navigate to="/iniciar-sesion?rol=dueno" replace />;
  if (session.company.isSuspended) return <Navigate to="/empresa/suspendida" replace />;
  if (session.company.validationStatus === 'approved') return <Navigate to="/empresa" replace />;

  const companyName = session.company.tradeName ?? session.company.legalName;

  if (rejected) {
    return (
      <>
        <AuthHeading title="Necesitamos que corrijas tus datos" before={<Badge tone="alert">Rechazada</Badge>}>
          <p>
            Revisamos el registro de <strong className="font-medium text-main">{companyName}</strong> y encontramos un problema. Corrígelo y lo volvemos a revisar.
          </p>
        </AuthHeading>
        {session.company.rejectionReason && (
          <div role="status" className="flex gap-2 rounded-xl border border-warning/30 bg-warning/10 p-4 text-xs lg:text-sm">
            <HiOutlineExclamationTriangle className="mt-px size-4 shrink-0 text-warning lg:size-4.5" aria-hidden />
            <div className="flex flex-col gap-2">
              <p className="font-medium text-warning">Motivo del rechazo</p>
              <p className="leading-relaxed text-main">{session.company.rejectionReason}</p>
            </div>
          </div>
        )}
        {company && catalog ? (
          <RejectedCompanyForm
            company={company}
            states={catalog.states}
            // Ya quedó pendiente: al recargar la sesión, esta misma página muestra «En revisión».
            onSuccess={() => {
              queryClient.invalidateQueries({ queryKey: ['company', 'owner'] });
              queryClient.invalidateQueries({ queryKey: ['session', 'owner'] });
            }}
          />
        ) : (
          <Spinner label="Cargando tus datos…" />
        )}
      </>
    );
  }

  return (
    <>
      <AuthHeading title="Estamos revisando tus datos" before={<Badge tone="alert">En revisión</Badge>}>
        <p>
          <strong className="font-medium text-main">{companyName}</strong> quedó registrada. En cuanto revisemos tus datos te avisamos por correo a{' '}
          <strong className="font-medium text-main">{session.email}</strong>.
        </p>
      </AuthHeading>
      <ReviewTimeline />
      <ContactCard title="¿Tienes prisa o algo cambió?" text="Escríbenos y lo revisamos contigo. Respondemos de lunes a sábado, de 9:00 a 19:00." />
    </>
  );
};
