import { Navigate } from 'react-router';
import { HiOutlineExclamationTriangle } from 'react-icons/hi2';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { ContactCard } from '@/components/dashboard/company-status/ContactCard';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';

// /empresa/suspendida — reemplaza todo el panel mientras la empresa está suspendida.
export const SuspendedPage = () => {
  const { data: session, isPending } = useGetOwnerMe();

  if (isPending) return <Spinner label="Cargando…" />;
  if (!session) return <Navigate to="/iniciar-sesion?rol=dueno" replace />;
  if (!session.company.isSuspended) return <Navigate to="/empresa" replace />;

  const { company } = session;
  const companyName = company.tradeName ?? company.legalName;

  return (
    <>
      <AuthHeading
        title="Tu empresa está suspendida"
        before={<Badge tone="alert">Suspendida</Badge>}
        description={
          <>
            Mientras <strong className="font-medium text-main">{companyName}</strong> esté suspendida, ni tú ni tu gente pueden usar Jormenda. Tus registros se conservan completos.
          </>
        }
      />
      {company.suspensionReason && (
        <div role="status" className="flex gap-2 rounded-xl border border-warning/30 bg-warning/10 p-4 text-xs lg:text-sm">
          <HiOutlineExclamationTriangle className="mt-px size-4 shrink-0 text-warning lg:size-4.5" aria-hidden />
          <div className="flex flex-col gap-2">
            <p className="font-medium text-warning">Motivo de la suspensión</p>
            <p className="leading-relaxed text-main">{company.suspensionReason}</p>
          </div>
        </div>
      )}
      <ContactCard title="Para reactivarla" text="Escríbenos por WhatsApp. En cuanto quede resuelto, la reactivamos el mismo día." />
    </>
  );
};
