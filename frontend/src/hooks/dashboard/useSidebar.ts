import { useState } from 'react';

// Lógica de la barra lateral de escritorio: plegada a iconos o abierta. En el celular no hay barra lateral.
export const useSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return {
    collapsed,
    actions: {
      toggleCollapsed: () => setCollapsed((value) => !value),
    },
  };
};
