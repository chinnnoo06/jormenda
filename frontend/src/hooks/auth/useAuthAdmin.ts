import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { confirmAdminEmailChange, forgotAdminPassword, loginAdmin, resetAdminPassword } from '@/services/auth/auth.service';

type TResetPasswordParams = { token: string; password: string };

// Acciones de acceso del administrador: login, recuperar la contraseña y confirmar el cambio de correo.
export const useAuthAdmin = () => {
  const queryClient = useQueryClient();

  const [errorLogin, setErrorLogin] = useState<string | null>(null);
  const [successLogin, setSuccessLogin] = useState<string | null>(null);

  const [errorForgotPassword, setErrorForgotPassword] = useState<string | null>(null);
  const [successForgotPassword, setSuccessForgotPassword] = useState<string | null>(null);

  const [errorResetPassword, setErrorResetPassword] = useState<string | null>(null);
  const [successResetPassword, setSuccessResetPassword] = useState<string | null>(null);

  const [errorConfirmEmailChange, setErrorConfirmEmailChange] = useState<string | null>(null);
  const [successConfirmEmailChange, setSuccessConfirmEmailChange] = useState<string | null>(null);

  const login = useMutation({
    mutationFn: loginAdmin,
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

  const forgotPassword = useMutation({
    mutationFn: forgotAdminPassword,
    onMutate: () => {
      setErrorForgotPassword(null);
      setSuccessForgotPassword(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorForgotPassword(state.error);
      setSuccessForgotPassword(state.success);
    },
  });

  const resetPassword = useMutation({
    mutationFn: ({ token, password }: TResetPasswordParams) => resetAdminPassword(token, password),
    onMutate: () => {
      setErrorResetPassword(null);
      setSuccessResetPassword(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorResetPassword(state.error);
      setSuccessResetPassword(state.success);
    },
  });

  const confirmEmailChange = useMutation({
    mutationFn: confirmAdminEmailChange,
    onMutate: () => {
      setErrorConfirmEmailChange(null);
      setSuccessConfirmEmailChange(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorConfirmEmailChange(state.error);
      setSuccessConfirmEmailChange(state.success);
    },
  });

  return {
    login: {
      handleLogin: login.mutate,
      loading: login.isPending,
      error: errorLogin,
      success: successLogin,
    },
    forgotPassword: {
      handleForgotPassword: forgotPassword.mutate,
      loading: forgotPassword.isPending,
      error: errorForgotPassword,
      success: successForgotPassword,
    },
    resetPassword: {
      handleResetPassword: resetPassword.mutate,
      loading: resetPassword.isPending,
      error: errorResetPassword,
      success: successResetPassword,
    },
    confirmEmailChange: {
      handleConfirmEmailChange: confirmEmailChange.mutate,
      loading: confirmEmailChange.isPending,
      error: errorConfirmEmailChange,
      success: successConfirmEmailChange,
    },
  };
};
