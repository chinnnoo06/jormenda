import { HiOutlineClock } from 'react-icons/hi2';
import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { MyRecordHistoryModal } from './MyRecordHistoryModal';

type TMyRecordHistoryButtonProps = {
  record: TTimeRecord;
  companyTimeZone: string;
};

// Solo consulta: también con el servicio vencido.
export const MyRecordHistoryButton = ({ record, companyTimeZone }: TMyRecordHistoryButtonProps) => (
  <ModalTrigger
    renderTrigger={(openModal) => (
      <ActionButton variant="ghost" onClick={openModal}>
        <HiOutlineClock aria-hidden />
        Historial
      </ActionButton>
    )}
  >
    {(closeModal, isOpen) => <MyRecordHistoryModal record={record} companyTimeZone={companyTimeZone} open={isOpen} onClose={closeModal} />}
  </ModalTrigger>
);
