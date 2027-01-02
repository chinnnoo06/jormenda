import { useEffect } from 'react';
import { HiOutlineArrowPath } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useCountdown } from '@/hooks/dashboard/useCountdown';
import { useAuthOwner } from '@/hooks/auth/useAuthOwner';
import { ActionButton } from '../ui/buttons/ActionButton';

const RESEND_SECONDS = 60;

const formatSeconds = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export const ResendVerifyEmailButton = ({ email }: { email: string }) => {
  const { seconds, restart } = useCountdown(RESEND_SECONDS);

  const { resendVerifyEmail } = useAuthOwner();

  useEffect(() => {
    if (resendVerifyEmail.error) toast.error(resendVerifyEmail.error, { id: 'resend-verify-email' });
  }, [resendVerifyEmail.error]);

  useEffect(() => {
    if (!resendVerifyEmail.success) return;
    toast.success(resendVerifyEmail.success, { id: 'resend-verify-email' });
    restart();
  }, [resendVerifyEmail.success, restart]);

  const waiting = seconds > 0;

  return (
    <ActionButton variant="primary" width="full" disabled={waiting || resendVerifyEmail.loading} onClick={() => resendVerifyEmail.handleResendVerifyEmail(email)}>
      <HiOutlineArrowPath aria-hidden />
      {resendVerifyEmail.loading ? 'Reenviando…' : waiting ? <span className="tabular-nums">Reenviar correo en {formatSeconds(seconds)}</span> : 'Reenviar correo'}
    </ActionButton>
  );
};
