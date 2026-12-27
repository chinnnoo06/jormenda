import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { activateWorker, loginWorker } from '@/services/auth/auth.service';

type TActivateParams = { token: string; password: string; acceptPrivacy: boolean };

// Acciones de acceso del trabajador: login y activar su cuenta.
export const useAuthWorker = () => {
  const queryClient = useQueryClient();

  const [errorLogin, setErrorLogin] = useState<string | null>(null);
  const [successLogin, setSuccessLogin] = useState<string | null>(null);

  const [errorActivate, setErrorActivate] = useState<string | null>(null);
  const [successActivate, setSuccessActivate] = useState<string | null>(null);

  const login = useMutation({
    mutationFn: loginWorker,
    onMutate: () => {
      setErrorLogin(null);
      setSuccessLogin(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorLogin(state.error);
      // Cuenta nueva, caché vacía: sin esto el layout tomaría la sesión anterior (p. ej. null) y regresaría al login, y lo
      // que guardó otra cuenta (la lectura sin conexión del trabajador) seguiría en el dispositivo.
      queryClient.removeQueries();
      setSuccessLogin(state.success);
    },
  });

  const activate = useMutation({
    mutationFn: ({ token, password, acceptPrivacy }: TActivateParams) => activateWorker(token, password, acceptPrivacy),
    onMutate: () => {
      setErrorActivate(null);
      setSuccessActivate(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorActivate(state.error);
      setSuccessActivate(state.success);
    },
  });

  return {
    login: {
      handleLogin: login.mutate,
      loading: login.isPending,
      error: errorLogin,
      success: successLogin,
    },
    activate: {
      handleActivate: activate.mutate,
      loading: activate.isPending,
      error: errorActivate,
      success: successActivate,
    },
  };
};
