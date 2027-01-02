import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router';
import { HiOutlineArrowLeft, HiOutlineBuildingOffice2, HiOutlineWrenchScrewdriver } from 'react-icons/hi2';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { ResendVerifyEmailButton } from '@/components/dashboard/auth/ResendVerifyEmailButton';
import { OwnerLoginForm } from '@/components/dashboard/auth/login/OwnerLoginForm';
import { SegmentedControl } from '@/components/dashboard/ui/navigation/SegmentedControl';
import { WorkerLoginForm } from '@/components/dashboard/auth/login/WorkerLoginForm';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import { useGetWorkerMe } from '@/hooks/auth/useGetWorkerMe';

type TRole = 'owner' | 'worker';

const ROLES = [
  { value: 'owner' as const, label: 'Soy dueño', icon: HiOutlineBuildingOffice2 },
  { value: 'worker' as const, label: 'Soy trabajador', icon: HiOutlineWrenchScrewdriver },
];

const ROLE_PARAM: Record<TRole, string> = { owner: 'dueno', worker: 'trabajador' };
const ROLE_KEY = 'jormenda-login-role';

const parseRole = (value: string | null): TRole | null =>
  value === ROLE_PARAM.worker ? 'worker' : value === ROLE_PARAM.owner ? 'owner' : null;

export const LoginPage = () => {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const [unverifiedEmail, setUnverifiedEmail] = useState('');
  const role = parseRole(params.get('rol')) ?? (localStorage.getItem(ROLE_KEY) === 'worker' ? 'worker' : 'owner');

  const ownerSession = useGetOwnerMe();
  const workerSession = useGetWorkerMe();

  useEffect(() => {
    localStorage.setItem(ROLE_KEY, role);
  }, [role]);

  const changeRole = (next: TRole) => {
    setParams(
      (prev) => {
        prev.set('rol', ROLE_PARAM[next]);
        return prev;
      },
      { replace: true },
    );
  };

  if (workerSession.data) return <Navigate to="/trabajador" replace />;
  if (ownerSession.data) return <Navigate to="/empresa" replace />;
  // Sin conexión, la del dueño queda en pausa (no se guarda en el dispositivo): no se espera, para que el trabajador con su
  // sesión guardada entre a su app y los demás vean el formulario.
  if ((ownerSession.isPending && ownerSession.fetchStatus !== 'paused') || (workerSession.isPending && workerSession.fetchStatus !== 'paused')) {
    return <Spinner label="Cargando…" />;
  }

  if (unverifiedEmail) {
    return (
      <AuthResult
        tone="mail"
        title="Confirma tu correo para entrar"
        actions={
          <>
            <ResendVerifyEmailButton email={unverifiedEmail} />
            <ActionButton variant="outline" width="full" onClick={() => setUnverifiedEmail('')}>
              <HiOutlineArrowLeft aria-hidden />
              Volver a iniciar sesión
            </ActionButton>
          </>
        }
      >
        <p>
          Te mandamos un enlace a <strong className="font-medium text-main">{unverifiedEmail}</strong>. Ábrelo para confirmar tu cuenta y vuelve a iniciar sesión.
        </p>
        <p>¿No llegó? Revisa tu carpeta de spam.</p>
      </AuthResult>
    );
  }

  return (
    <>
      <AuthHeading title="Inicia sesión" description="Entra a tu panel para ver la jornada de tu gente, o a tu app para marcar la tuya." />
      <SegmentedControl label="Tipo de cuenta" value={role} options={ROLES} onChange={changeRole} fullWidth />
      {role === 'owner' ? (
        <>
          <OwnerLoginForm onSuccess={() => navigate('/empresa', { replace: true })} onUnverified={setUnverifiedEmail} />
          <div className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-4 text-xs leading-relaxed lg:text-sm">
            <p className="font-medium text-main">¿Todavía no tienes cuenta?</p>
            <p className="text-secondary">
              <Link to="/registro" className="font-medium text-main underline underline-offset-2 outline-none transition-colors duration-300 hover:text-brand focus-visible:text-brand">Registra tu empresa</Link> y pruébala gratis, sin tarjeta.
            </p>
          </div>
        </>
      ) : (
        <>
          <WorkerLoginForm onSuccess={() => navigate('/trabajador', { replace: true })} />
          <div className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-4 text-xs leading-relaxed lg:text-sm">
            <p className="font-medium text-main">¿Olvidaste tu contraseña?</p>
            <p className="text-secondary">Pídele un enlace nuevo a tu patrón. Desde ahí defines otra contraseña.</p>
          </div>
        </>
      )}
    </>
  );
};
