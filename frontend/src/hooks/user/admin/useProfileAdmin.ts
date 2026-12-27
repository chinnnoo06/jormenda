import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { changeAdminPassword, requestAdminEmailChange } from '@/services/user/admin/admin.service';

export const useProfileAdmin = () => {
  const queryClient = useQueryClient();

  const [errorRequestEmailChange, setErrorRequestEmailChange] = useState<string | null>(null);
  const [successRequestEmailChange, setSuccessRequestEmailChange] = useState<string | null>(null);

  const [errorChangePassword, setErrorChangePassword] = useState<string | null>(null);
  const [successChangePassword, setSuccessChangePassword] = useState<string | null>(null);

  const requestEmailChange = useMutation({
    mutationFn: requestAdminEmailChange,
    onMutate: () => {
      setErrorRequestEmailChange(null);
      setSuccessRequestEmailChange(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorRequestEmailChange(state.error);
      setSuccessRequestEmailChange(state.success);
      queryClient.invalidateQueries({ queryKey: ['admin'] });
    },
  });

  const changePassword = useMutation({
    mutationFn: changeAdminPassword,
    onMutate: () => {
      setErrorChangePassword(null);
      setSuccessChangePassword(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorChangePassword(state.error);
      setSuccessChangePassword(state.success);
    },
  });

  return {
    requestEmailChange: {
      handleRequestEmailChange: requestEmailChange.mutate,
      loading: requestEmailChange.isPending,
      error: errorRequestEmailChange,
      success: successRequestEmailChange,
    },
    changePassword: {
      handleChangePassword: changePassword.mutate,
      loading: changePassword.isPending,
      error: errorChangePassword,
      success: successChangePassword,
    },
  };
};
