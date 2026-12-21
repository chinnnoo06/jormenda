import { useQuery } from '@tanstack/react-query';
import { checkInvitation } from '@/services/company/invitation.service';

// No se vuelve a revisar mientras se llena el formulario; al enviar, el backend la revisa otra vez.
export const useCheckInvitation = ({ token }: { token: string }) =>
  useQuery({
    queryKey: ['invitation', 'check', token],
    queryFn: () => checkInvitation(token),
    enabled: token !== '',
    staleTime: Infinity,
  });
