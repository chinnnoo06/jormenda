import { HiOutlineArrowDownTray } from 'react-icons/hi2';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { DownloadMyHistoryModal } from './DownloadMyHistoryModal';

type TDownloadMyHistoryButtonProps = {
  /** El rango que está viendo en el Historial. */
  defaultRange: { from: string; to: string };
  today: string;
};

// Descargar también se puede con el servicio vencido (el backend lo permite): no usa readOnly.
export const DownloadMyHistoryButton = ({ defaultRange, today }: TDownloadMyHistoryButtonProps) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton variant="outline" onClick={openModal}>
        <HiOutlineArrowDownTray aria-hidden />
        Descargar mi historial
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <DownloadMyHistoryModal defaultRange={defaultRange} today={today} open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
