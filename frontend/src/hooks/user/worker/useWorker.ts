import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createWorker,
  deactivateWorker,
  deleteWorkerAvatar,
  reactivateWorker,
  resetWorkerAccess,
  updateWorker,
  updateWorkerAvatar,
} from '@/services/user/worker/worker.service';
import type { TDeactivateWorkerForm, TUpdateWorkerForm } from '@/schemas/user/worker/worker.form.schemas';

// Sin workerId solo sirve el alta; las demás acciones son sobre un trabajador.
export const useWorker = ({ workerId = '' }: { workerId?: string } = {}) => {
  const queryClient = useQueryClient();

  const [errorCreate, setErrorCreate] = useState<string | null>(null);
  const [successCreate, setSuccessCreate] = useState<string | null>(null);
  const [link, setLink] = useState<string | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);

  const [errorUpdate, setErrorUpdate] = useState<string | null>(null);
  const [successUpdate, setSuccessUpdate] = useState<string | null>(null);
  const [updateWarnings, setUpdateWarnings] = useState<string[]>([]);

  const [errorUpdateAvatar, setErrorUpdateAvatar] = useState<string | null>(null);
  const [successUpdateAvatar, setSuccessUpdateAvatar] = useState<string | null>(null);

  const [errorDeleteAvatar, setErrorDeleteAvatar] = useState<string | null>(null);
  const [successDeleteAvatar, setSuccessDeleteAvatar] = useState<string | null>(null);

  const [errorDeactivate, setErrorDeactivate] = useState<string | null>(null);
  const [successDeactivate, setSuccessDeactivate] = useState<string | null>(null);

  const [errorReactivate, setErrorReactivate] = useState<string | null>(null);
  const [successReactivate, setSuccessReactivate] = useState<string | null>(null);

  const [errorResetAccess, setErrorResetAccess] = useState<string | null>(null);
  const [successResetAccess, setSuccessResetAccess] = useState<string | null>(null);
  const [resetLink, setResetLink] = useState<string | null>(null);

  // El detalle (con sus pestañas), la lista y la bitácora; baja y reactivación cambian además el conteo del plan
  // y la obligación del registro (depende de los activos).
  const invalidateWorker = ({ activeCount = false, onlyDetail = false } = {}) => {
    queryClient.invalidateQueries({ queryKey: ['worker', workerId], exact: onlyDetail });
    queryClient.invalidateQueries({ queryKey: ['workers'] });
    queryClient.invalidateQueries({ queryKey: ['company', 'audit-logs'] });
    if (!activeCount) return;
    queryClient.invalidateQueries({ queryKey: ['company', 'plan'] });
    queryClient.invalidateQueries({ queryKey: ['company', 'legal-warnings'] });
  };

  const create = useMutation({
    mutationFn: createWorker,
    onMutate: () => {
      setErrorCreate(null);
      setSuccessCreate(null);
      setLink(null);
      setWarnings([]);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorCreate(state.error);
      setSuccessCreate(state.success);
      setLink(state.link);
      setWarnings(state.warnings);
      queryClient.invalidateQueries({ queryKey: ['workers'] });
      queryClient.invalidateQueries({ queryKey: ['company', 'plan'] });
      queryClient.invalidateQueries({ queryKey: ['company', 'legal-warnings'] });
    },
  });

  const update = useMutation({
    mutationFn: (data: TUpdateWorkerForm) => updateWorker(workerId, data),
    onMutate: () => {
      setErrorUpdate(null);
      setSuccessUpdate(null);
      setUpdateWarnings([]);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorUpdate(state.error);
      setSuccessUpdate(state.success);
      setUpdateWarnings(state.warnings);
      invalidateWorker();
    },
  });

  const updateAvatar = useMutation({
    mutationFn: (avatar: File) => updateWorkerAvatar(workerId, avatar),
    onMutate: () => {
      setErrorUpdateAvatar(null);
      setSuccessUpdateAvatar(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorUpdateAvatar(state.error);
      setSuccessUpdateAvatar(state.success);
      invalidateWorker({ onlyDetail: true });
    },
  });

  const deleteAvatar = useMutation({
    mutationFn: () => deleteWorkerAvatar(workerId),
    onMutate: () => {
      setErrorDeleteAvatar(null);
      setSuccessDeleteAvatar(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorDeleteAvatar(state.error);
      setSuccessDeleteAvatar(state.success);
      invalidateWorker({ onlyDetail: true });
    },
  });

  const deactivate = useMutation({
    mutationFn: (data: TDeactivateWorkerForm) => deactivateWorker(workerId, data),
    onMutate: () => {
      setErrorDeactivate(null);
      setSuccessDeactivate(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorDeactivate(state.error);
      setSuccessDeactivate(state.success);
      invalidateWorker({ activeCount: true });
    },
  });

  const reactivate = useMutation({
    mutationFn: () => reactivateWorker(workerId),
    onMutate: () => {
      setErrorReactivate(null);
      setSuccessReactivate(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorReactivate(state.error);
      setSuccessReactivate(state.success);
      invalidateWorker({ activeCount: true });
    },
  });

  const resetAccess = useMutation({
    mutationFn: () => resetWorkerAccess(workerId),
    onMutate: () => {
      setErrorResetAccess(null);
      setSuccessResetAccess(null);
      setResetLink(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorResetAccess(state.error);
      setSuccessResetAccess(state.success);
      setResetLink(state.link);
      invalidateWorker({ onlyDetail: true });
    },
  });

  return {
    createWorker: {
      handleCreateWorker: create.mutate,
      loading: create.isPending,
      error: errorCreate,
      success: successCreate,
      link,
      warnings,
    },
    updateWorker: {
      handleUpdateWorker: update.mutate,
      loading: update.isPending,
      error: errorUpdate,
      success: successUpdate,
      warnings: updateWarnings,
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
    deactivateWorker: {
      handleDeactivateWorker: deactivate.mutate,
      loading: deactivate.isPending,
      error: errorDeactivate,
      success: successDeactivate,
    },
    reactivateWorker: {
      handleReactivateWorker: reactivate.mutate,
      loading: reactivate.isPending,
      error: errorReactivate,
      success: successReactivate,
    },
    resetAccess: {
      handleResetAccess: resetAccess.mutate,
      loading: resetAccess.isPending,
      error: errorResetAccess,
      success: successResetAccess,
      link: resetLink,
    },
  };
};
