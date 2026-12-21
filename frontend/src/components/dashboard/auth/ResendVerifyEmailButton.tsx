import { HiOutlineArrowPath } from 'react-icons/hi2';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useCountdown } from '@/hooks/ui/useCountdown';
import { resendOwnerVerifyEmail } from '@/services/auth/auth.service';
import { ActionButton } from '../ui/buttons/ActionButton';

type TResendVerifyEmailButtonProps = {
  email: string;
};

const RESEND_SECONDS = 60;

const formatSeconds = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export const ResendVerifyEmailButton = ({ email }: TResendVerifyEmailButtonProps) => {
  const { seconds, restart } = useCountdown(RESEND_SECONDS);

  const { mutate, isPending } = useMutation({
    mutationFn: resendOwnerVerifyEmail,
    onSuccess: (state) => {
      if (state.error) {
        toast.error(state.error, { id: 'resend-verify-email' });
        return;
      }
      toast.success(state.success, { id: 'resend-verify-email' });
      restart();
    },
  });

  const waiting = seconds > 0;

  return (
    <ActionButton variant="primary" width="full" disabled={waiting || isPending} onClick={() => mutate(email)}>
      <HiOutlineArrowPath aria-hidden />
      {isPending ? 'Reenviando…' : waiting ? <span className="tabular-nums">Reenviar correo en {formatSeconds(seconds)}</span> : 'Reenviar correo'}
    </ActionButton>
  );
};
