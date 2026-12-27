import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { DownloadMyHistoryForm } from './DownloadMyHistoryForm';

type TDownloadMyHistoryModalProps = {
  defaultRange: { from: string; to: string };
  today: string;
  open: boolean;
  onClose: () => void;
};

export const DownloadMyHistoryModal = ({ defaultRange, today, open, onClose }: TDownloadMyHistoryModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Descargar mi historial"
    description="Tus marcas, tus horas (ordinarias, extra y descansos), tus avisos y tus correcciones del periodo."
  >
    <DownloadMyHistoryForm defaultRange={defaultRange} today={today} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
