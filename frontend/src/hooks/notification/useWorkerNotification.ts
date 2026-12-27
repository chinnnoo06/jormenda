import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { markAllNotificationsAsReadForWorker, markNotificationAsReadForWorker } from '@/services/notification.service';

export const useWorkerNotification = () => {
  const queryClient = useQueryClient();

  const [errorMarkAsRead, setErrorMarkAsRead] = useState<string | null>(null);
  const [successMarkAsRead, setSuccessMarkAsRead] = useState<string | null>(null);

  const [errorMarkAllAsRead, setErrorMarkAllAsRead] = useState<string | null>(null);
  const [successMarkAllAsRead, setSuccessMarkAllAsRead] = useState<string | null>(null);

  // La lista y el contador del menú (comparten la llave).
  const invalidateNotifications = () => queryClient.invalidateQueries({ queryKey: ['notifications', 'worker'] });

  const markAsRead = useMutation({
    mutationFn: markNotificationAsReadForWorker,
    onMutate: () => {
      setErrorMarkAsRead(null);
      setSuccessMarkAsRead(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorMarkAsRead(state.error);
      setSuccessMarkAsRead(state.success);
      invalidateNotifications();
    },
  });

  const markAllAsRead = useMutation({
    mutationFn: markAllNotificationsAsReadForWorker,
    onMutate: () => {
      setErrorMarkAllAsRead(null);
      setSuccessMarkAllAsRead(null);
    },
    onSuccess: (state) => {
      if (state.error) return setErrorMarkAllAsRead(state.error);
      setSuccessMarkAllAsRead(state.success);
      invalidateNotifications();
    },
  });

  return {
    markAsRead: {
      handleMarkAsRead: markAsRead.mutate,
      loading: markAsRead.isPending,
      error: errorMarkAsRead,
      success: successMarkAsRead,
    },
    markAllAsRead: {
      handleMarkAllAsRead: () => markAllAsRead.mutate(),
      loading: markAllAsRead.isPending,
      error: errorMarkAllAsRead,
      success: successMarkAllAsRead,
    },
  };
};
