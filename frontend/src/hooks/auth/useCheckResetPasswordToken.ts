import { useQuery } from '@tanstack/react-query';
import { checkAdminResetPasswordToken, checkOwnerResetPasswordToken } from '@/services/auth/auth.service';

const CHECK_RESET_PASSWORD_TOKEN = {
  owner: checkOwnerResetPasswordToken,
  admin: checkAdminResetPasswordToken,
} as const;

// No se vuelve a revisar mientras se llena el formulario; al guardar, el backend lo revisa otra vez.
type TUseCheckResetPasswordTokenParams = {
  account: keyof typeof CHECK_RESET_PASSWORD_TOKEN;
  token: string;
};

export const useCheckResetPasswordToken = ({ account, token }: TUseCheckResetPasswordTokenParams) =>
  useQuery({
    queryKey: ['reset-password', 'check', account, token],
    queryFn: () => CHECK_RESET_PASSWORD_TOKEN[account](token),
    enabled: token !== '',
    staleTime: Infinity,
  });
