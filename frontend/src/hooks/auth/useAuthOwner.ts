import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { confirmOwnerEmailChange, forgotOwnerPassword, loginOwner, registerOwner, resendOwnerVerifyEmail, resetOwnerPassword, verifyOwnerEmail } from '@/services/auth/auth.service';

type TResetPasswordParams = { token: string; password: string };

// Acciones de acceso del dueño: login, registro, verificar y reenviar el correo, recuperar la contraseña y confirmar el cambio de correo.
export const useAuthOwner = () => {
  const queryClient = useQueryClient();

  const [errorLogin, setErrorLogin] = useState<string | null>(null);
  const [successLogin, setSuccessLogin] = useState<string | null>(null);
  const [codeLogin, setCodeLogin] = useState<string | null>(null);

  const [errorRegister, setErrorRegister] = useState<string | null>(null);
  const [successRegister, setSuccessRegister] = useState<string | null>(null);

  const [errorVerifyEmail, setErrorVerifyEmail] = useState<string | null>(null);
  const [successVerifyEmail, setSuccessVerifyEmail] = useState<string | null>(null);

  const [errorResendVerifyEmail, setErrorResendVerifyEmail] = useState<string | null>(null);
  const [successResendVerifyEmail, setSuccessResendVerifyEmail] = useState<string | null>(null);

  const [errorForgotPassword, setErrorForgotPassword] = useState<string | null>(null);
  const [successForgotPassword, setSuccessForgotPassword] = useState<string | null>(null);

  const [errorResetPassword, setErrorResetPassword] = useState<string | null>(null);
  const [successResetPassword, setSuccessResetPassword] = useState<string | null>(null);

  const [errorConfirmEmailChange, setErrorConfirmEmailChange] = useState<string | null>(null);
  const [successConfirmEmailChange, setSuccessConfirmEmailChange] = useState<string | null>(null);

  const login = useMutation({
    mutationFn: loginOwner,
    onMutate: () => {
      setErrorLogin(null);
      setSuccessLogin(null);
      setCodeLogin(null);
    },
    onSuccess: (state) => {
      if (state.error) {
        setCodeLogin(state.code ?? null);
        return setErrorLogin(state.error);
      }
      // Cuenta nueva, caché vacía: sin esto el layout tomaría la sesión anterior (p. ej. null) y regresaría al login, y lo
      // que guardó otra cuenta (la lectura sin conexión del trabajador) seguiría en el dispositivo.
      queryClient.removeQueries();
      setSuccessLogin(state.success);
    },
  });

  const register = useMutation({
    mutationFn: registerOwner,
    onMutate: () => {
      setErrorRegister(null);
      setSuccessRegister(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorRegister(state.error);
      setSuccessRegister(state.success);
    },
  });

  const verifyEmail = useMutation({
    mutationFn: verifyOwnerEmail,
    onMutate: () => {
      setErrorVerifyEmail(null);
      setSuccessVerifyEmail(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorVerifyEmail(state.error);
      setSuccessVerifyEmail(state.success);
    },
  });

  const resendVerifyEmail = useMutation({
    mutationFn: resendOwnerVerifyEmail,
    onMutate: () => {
      setErrorResendVerifyEmail(null);
      setSuccessResendVerifyEmail(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorResendVerifyEmail(state.error);
      setSuccessResendVerifyEmail(state.success);
    },
  });

  const forgotPassword = useMutation({
    mutationFn: forgotOwnerPassword,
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
    mutationFn: ({ token, password }: TResetPasswordParams) => resetOwnerPassword(token, password),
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
    mutationFn: confirmOwnerEmailChange,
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
      code: codeLogin,
    },
    register: {
      handleRegister: register.mutate,
      loading: register.isPending,
      error: errorRegister,
      success: successRegister,
    },
    verifyEmail: {
      handleVerifyEmail: verifyEmail.mutate,
      loading: verifyEmail.isPending,
      error: errorVerifyEmail,
      success: successVerifyEmail,
    },
    resendVerifyEmail: {
      handleResendVerifyEmail: resendVerifyEmail.mutate,
      loading: resendVerifyEmail.isPending,
      error: errorResendVerifyEmail,
      success: successResendVerifyEmail,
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
