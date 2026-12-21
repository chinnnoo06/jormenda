import { createContext, useContext } from 'react';

// Si la barra está plegada a iconos. Lo leen los renglones de adentro (enlaces, tooltips, empresa).
export const SidebarContext = createContext(false);

export const useSidebarCollapsed = () => useContext(SidebarContext);
