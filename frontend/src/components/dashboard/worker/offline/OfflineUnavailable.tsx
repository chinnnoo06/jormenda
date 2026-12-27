import type { ReactNode } from 'react';
import { HiOutlineSignalSlash } from 'react-icons/hi2';
import { Card } from '../../ui/data-display/Card';
import { EmptyState } from '../../ui/feedback/EmptyState';

// Sin conexión y sin nada guardado para esta pantalla (nunca se abrió con señal en este dispositivo). Se usa cuando la
// consulta está en pausa (fetchStatus 'paused') sin datos propios: undefined o los de la página anterior (placeholder).
export const OfflineUnavailable = ({ action }: { action?: ReactNode }) => (
  <Card>
    <EmptyState title="Sin conexión" icon={<HiOutlineSignalSlash aria-hidden />} action={action}>
      Esta información todavía no se ha cargado en este dispositivo. Ábrela cuando tengas señal y después podrás verla sin conexión.
    </EmptyState>
  </Card>
);
