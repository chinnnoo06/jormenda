import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { ActivateAccountForm } from '@/components/dashboard/auth/activate-account/ActivateAccountForm';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { InvitedBy } from '@/components/dashboard/auth/activate-account/InvitedBy';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { getInitials } from '@/utils/dashboard/initials';
import { useCheckWorkerActivation } from '@/hooks/auth/useCheckWorkerActivation';

export const ActivateAccountPage = () => {
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';
  const [done, setDone] = useState(false);

  const { data } = useCheckWorkerActivation({ token });

  if (done) {
    return (
      <AuthResult tone="success" title="Tu cuenta quedó activada" actions={<LinkButton href="/iniciar-sesion?rol=trabajador" width="full">Iniciar sesión<HiOutlineArrowRight aria-hidden /></LinkButton>}>
        <p>Entra con tu usuario y tu contraseña para empezar a registrar tu jornada.</p>
      </AuthResult>
    );
  }

  if (token === '' || data?.status === 'invalid') {
    return (
      <AuthResult tone="expired" title="Este enlace ya no sirve">
        <p>Venció o ya se usó. Los enlaces de activación duran 72 horas y sirven una sola vez. Pídele uno nuevo a tu patrón.</p>
      </AuthResult>
    );
  }

  if (data?.status === 'blocked') {
    return (
      <AuthResult tone="blocked" title="Por ahora no puedes activar tu cuenta">
        <p>Habla con tu patrón.</p>
      </AuthResult>
    );
  }

  if (!data) return <Spinner label="Revisando tu enlace…" />;

  const firstName = data.fullName.trim().split(/\s+/)[0];

  return (
    <>
      <AuthHeading title={`Hola, ${firstName}`} before={<InvitedBy initials={getInitials(data.companyName)} company={data.companyName} text="te invitó" />} description="Crea tu contraseña para empezar a registrar tu jornada desde el celular." />
      <ActivateAccountForm token={token} username={data.username} onSuccess={() => setDone(true)} />
    </>
  );
};
