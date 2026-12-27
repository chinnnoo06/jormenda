import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { changeOwnerPassword, deleteOwnerAvatar, requestOwnerEmailChange, updateOwnerAvatar, updateOwnerProfile } from '@/services/user/owner/owner.service';

export const useProfileOwner = () => {
  const queryClient = useQueryClient();

  const [errorUpdateProfile, setErrorUpdateProfile] = useState<string | null>(null);
  const [successUpdateProfile, setSuccessUpdateProfile] = useState<string | null>(null);

  const [errorUpdateAvatar, setErrorUpdateAvatar] = useState<string | null>(null);
  const [successUpdateAvatar, setSuccessUpdateAvatar] = useState<string | null>(null);

  const [errorDeleteAvatar, setErrorDeleteAvatar] = useState<string | null>(null);
  const [successDeleteAvatar, setSuccessDeleteAvatar] = useState<string | null>(null);

  const [errorRequestEmailChange, setErrorRequestEmailChange] = useState<string | null>(null);
  const [successRequestEmailChange, setSuccessRequestEmailChange] = useState<string | null>(null);

  const [errorChangePassword, setErrorChangePassword] = useState<string | null>(null);
  const [successChangePassword, setSuccessChangePassword] = useState<string | null>(null);

  // El nombre y la foto también salen en el header: se invalidan el perfil y la sesión.
  const invalidateProfile = () => {
    queryClient.invalidateQueries({ queryKey: ['owner'] });
    queryClient.invalidateQueries({ queryKey: ['session', 'owner'] });
  };

  const updateProfile = useMutation({
    mutationFn: updateOwnerProfile,
    onMutate: () => {
      setErrorUpdateProfile(null);
      setSuccessUpdateProfile(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorUpdateProfile(state.error);
      setSuccessUpdateProfile(state.success);
      invalidateProfile();
    },
  });

  const updateAvatar = useMutation({
    mutationFn: updateOwnerAvatar,
    onMutate: () => {
      setErrorUpdateAvatar(null);
      setSuccessUpdateAvatar(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorUpdateAvatar(state.error);
      setSuccessUpdateAvatar(state.success);
      invalidateProfile();
    },
  });

  const deleteAvatar = useMutation({
    mutationFn: deleteOwnerAvatar,
    onMutate: () => {
      setErrorDeleteAvatar(null);
      setSuccessDeleteAvatar(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorDeleteAvatar(state.error);
      setSuccessDeleteAvatar(state.success);
      invalidateProfile();
    },
  });

  const requestEmailChange = useMutation({
    mutationFn: requestOwnerEmailChange,
    onMutate: () => {
      setErrorRequestEmailChange(null);
      setSuccessRequestEmailChange(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorRequestEmailChange(state.error);
      setSuccessRequestEmailChange(state.success);
      queryClient.invalidateQueries({ queryKey: ['owner'] });
    },
  });

  const changePassword = useMutation({
    mutationFn: changeOwnerPassword,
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
    updateProfile: {
      handleUpdateProfile: updateProfile.mutate,
      loading: updateProfile.isPending,
      error: errorUpdateProfile,
      success: successUpdateProfile,
    },
    updateAvatar: {
      handleUpdateAvatar: updateAvatar.mutate,
      loading: updateAvatar.isPending,
      error: errorUpdateAvatar,
      success: successUpdateAvatar,
    },
    deleteAvatar: {
      handleDeleteAvatar: deleteAvatar.mutate,
      loading: deleteAvatar.isPending,
      error: errorDeleteAvatar,
      success: successDeleteAvatar,
    },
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
