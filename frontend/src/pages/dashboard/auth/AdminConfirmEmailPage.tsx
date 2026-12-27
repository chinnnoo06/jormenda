import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { useAuthAdmin } from '@/hooks/auth/useAuthAdmin';

export const AdminConfirmEmailPage = () => {
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';

  const { confirmEmailChange } = useAuthAdmin();
  const { handleConfirmEmailChange } = confirmEmailChange;

  // Una sola vez al abrir el enlace (en desarrollo, React monta dos veces los efectos).
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    handleConfirmEmailChange(token);
  }, [handleConfirmEmailChange, token]);

  if (confirmEmailChange.error) {
    return (
      <AuthResult tone="expired" title="No pudimos cambiar tu correo" actions={<LinkButton href="/admin/iniciar-sesion" width="full">Ir a iniciar sesión<HiOutlineArrowRight aria-hidden /></LinkButton>}>
        <p>{confirmEmailChange.error}</p>
        <p>Los enlaces para confirmar tu correo nuevo duran 24 horas y sirven una sola vez. Mientras, entras con tu correo actual.</p>
      </AuthResult>
    );
  }

  if (!confirmEmailChange.success) return <Spinner label="Confirmando tu correo nuevo…" />;

  return (
    <AuthResult tone="success" title={confirmEmailChange.success} actions={<LinkButton href="/admin/iniciar-sesion" width="full">Iniciar sesión<HiOutlineArrowRight aria-hidden /></LinkButton>}>
      <p>Por seguridad, cerramos tus sesiones abiertas.</p>
    </AuthResult>
  );
};
