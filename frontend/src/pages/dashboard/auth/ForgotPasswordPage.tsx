import { HiOutlineArrowLeft } from 'react-icons/hi2';
import { useState } from 'react';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { BackLink } from '@/components/dashboard/ui/navigation/BackLink';
import { ForgotPasswordForm } from '@/components/dashboard/auth/forgot-password/ForgotPasswordForm';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';

export const ForgotPasswordPage = () => {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <AuthResult tone="mail" title="Revisa tu correo" actions={<LinkButton href="/iniciar-sesion" variant="outline" width="full"><HiOutlineArrowLeft aria-hidden />Volver a iniciar sesión</LinkButton>}>
        <p>Si el correo está registrado, te mandamos un enlace para crear una contraseña nueva. Es válido por 1 hora.</p>
        <p>¿No llegó? Revisa tu carpeta de spam o vuelve a pedirlo en unos minutos.</p>
      </AuthResult>
    );
  }

  return (
    <>
      <AuthHeading title="Recupera tu contraseña" before={<BackLink href="/iniciar-sesion">Volver a iniciar sesión</BackLink>}>
        Escribe tu correo y te mandamos un enlace para crear una nueva. Es válido por 1 hora.
      </AuthHeading>
      <ForgotPasswordForm account="owner" onSuccess={() => setSent(true)} />
      <div className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-4 text-xs leading-relaxed lg:text-sm">
        <p className="font-medium text-main">¿Eres trabajador?</p>
        <p className="text-secondary">Pídele un enlace nuevo a tu patrón. Desde ahí defines otra contraseña.</p>
      </div>
    </>
  );
};
