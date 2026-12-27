import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { useAuthOwner } from '@/hooks/auth/useAuthOwner';

export const VerifyEmailPage = () => {
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';

  const { verifyEmail } = useAuthOwner();
  const { handleVerifyEmail } = verifyEmail;

  // Una sola vez al abrir el enlace (en desarrollo, React monta dos veces los efectos).
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    handleVerifyEmail(token);
  }, [handleVerifyEmail, token]);

  if (verifyEmail.error) {
    return (
      <AuthResult tone="expired" title="No pudimos confirmar tu correo" actions={<LinkButton href="/iniciar-sesion" width="full">Iniciar sesión para reenviarlo<HiOutlineArrowRight aria-hidden /></LinkButton>}>
        <p>{verifyEmail.error}</p>
        <p>Los enlaces para confirmar el correo duran 24 horas. Inicia sesión y te mandamos uno nuevo.</p>
      </AuthResult>
    );
  }

  if (!verifyEmail.success) return <Spinner label="Confirmando tu correo…" />;

  return (
    <AuthResult tone="success" title={verifyEmail.success} actions={<LinkButton href="/iniciar-sesion" width="full">Iniciar sesión<HiOutlineArrowRight aria-hidden /></LinkButton>}>
      <p>Ya puedes entrar con tu correo y tu contraseña. Revisamos los datos de tu empresa y te avisamos por correo cuando quede lista para operar.</p>
    </AuthResult>
  );
};
