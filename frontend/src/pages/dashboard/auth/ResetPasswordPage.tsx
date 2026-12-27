import { HiOutlineArrowPath, HiOutlineArrowRight } from 'react-icons/hi2';
import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { OwnerResetPasswordForm } from '@/components/dashboard/auth/forgot-password/OwnerResetPasswordForm';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { useCheckResetPasswordToken } from '@/hooks/auth/useCheckResetPasswordToken';

export const ResetPasswordPage = () => {
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';
  const [done, setDone] = useState(false);

  const check = useCheckResetPasswordToken({ account: 'owner', token });

  if (done) {
    return (
      <AuthResult tone="success" title="Listo, ya tienes contraseña nueva" actions={<LinkButton href="/iniciar-sesion" width="full">Iniciar sesión<HiOutlineArrowRight aria-hidden /></LinkButton>}>
        <p>Cerramos las sesiones abiertas en otros equipos. Entra con tu contraseña nueva.</p>
      </AuthResult>
    );
  }

  if (token === '' || check.data === false) {
    return (
      <AuthResult tone="expired" title="Este enlace ya no sirve" actions={<LinkButton href="/olvide-mi-contrasena" width="full"><HiOutlineArrowPath aria-hidden />Pedir un enlace nuevo</LinkButton>}>
        <p>El enlace venció o ya se usó. Los enlaces para cambiar la contraseña duran 1 hora y sirven una sola vez.</p>
      </AuthResult>
    );
  }

  if (check.isPending) return <Spinner label="Revisando tu enlace…" />;

  return (
    <>
      <AuthHeading title="Crea una contraseña nueva" description="Elige una que no uses en otros sitios." />
      <OwnerResetPasswordForm token={token} onSuccess={() => setDone(true)} />
    </>
  );
};
