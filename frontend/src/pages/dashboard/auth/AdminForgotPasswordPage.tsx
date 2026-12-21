import { HiOutlineArrowLeft } from 'react-icons/hi2';
import { useState } from 'react';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { BackLink } from '@/components/dashboard/ui/navigation/BackLink';
import { ForgotPasswordForm } from '@/components/dashboard/auth/forgot-password/ForgotPasswordForm';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';

export const AdminForgotPasswordPage = () => {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <AuthResult tone="mail" title="Revisa tu correo" actions={<LinkButton href="/admin/iniciar-sesion" variant="outline" width="full"><HiOutlineArrowLeft aria-hidden />Volver a iniciar sesión</LinkButton>}>
        <p>Si el correo está registrado, te mandamos un enlace para crear una contraseña nueva. Es válido por 1 hora.</p>
        <p>¿No llegó? Revisa tu carpeta de spam o vuelve a pedirlo en unos minutos.</p>
      </AuthResult>
    );
  }

  return (
    <>
      <AuthHeading title="Recupera tu contraseña" before={<BackLink href="/admin/iniciar-sesion">Volver a iniciar sesión</BackLink>}>
        Escribe tu correo y te mandamos un enlace para crear una nueva. Es válido por 1 hora.
      </AuthHeading>
      <ForgotPasswordForm account="admin" onSuccess={() => setSent(true)} />
    </>
  );
};
