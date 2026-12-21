import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router';
import { useMutation } from '@tanstack/react-query';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { confirmAdminEmailChange } from '@/services/auth/auth.service';

export const AdminConfirmEmailPage = () => {
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';

  const { mutate, data } = useMutation({ mutationFn: confirmAdminEmailChange });

  // Una sola vez al abrir el enlace (en desarrollo, React monta dos veces los efectos).
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    mutate(token);
  }, [mutate, token]);

  if (!data) return <Spinner label="Confirmando tu correo nuevo…" />;

  if (data.error) {
    return (
      <AuthResult tone="expired" title="No pudimos cambiar tu correo" actions={<LinkButton href="/admin/iniciar-sesion" width="full">Ir a iniciar sesión<HiOutlineArrowRight aria-hidden /></LinkButton>}>
        <p>{data.error}</p>
        <p>Los enlaces para confirmar tu correo nuevo duran 24 horas y sirven una sola vez. Mientras, entras con tu correo actual.</p>
      </AuthResult>
    );
  }

  return (
    <AuthResult tone="success" title={data.success} actions={<LinkButton href="/admin/iniciar-sesion" width="full">Iniciar sesión<HiOutlineArrowRight aria-hidden /></LinkButton>}>
      <p>Por seguridad, cerramos tus sesiones abiertas.</p>
    </AuthResult>
  );
};
