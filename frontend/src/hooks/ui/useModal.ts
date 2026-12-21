import { useCallback, useState } from 'react';

// Abierto o cerrado de un modal. La animación y el montaje del contenido los resuelve Dialog.
export const useModal = (initialOpen = false) => {
  const [open, setOpen] = useState(initialOpen);

  // Referencias estables: si cambian en cada render, los efectos que las usan se disparan de más.
  const openModal = useCallback(() => setOpen(true), []);
  const closeModal = useCallback(() => setOpen(false), []);

  return {
    open,
    actions: { openModal, closeModal, setOpen },
  };
};
