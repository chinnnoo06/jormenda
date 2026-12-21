import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { logout } from '@/services/auth/auth.service';

// Cierra la sesión en el backend (borra la cookie), manda al login y vacía la caché: nada de la cuenta queda en memoria.
export const useLogout = (redirectTo: string) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: (state) => {
      if (state.error) {
        toast.error(state.error, { id: 'logout' });
        return;
      }
      navigate(redirectTo, { replace: true });
      queryClient.clear();
      toast.success('Cerraste sesión', { id: 'logout' });
    },
  });
};
