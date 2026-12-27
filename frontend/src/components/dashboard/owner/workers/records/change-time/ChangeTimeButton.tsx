import { useOutletContext } from 'react-router';
import { HiOutlineCheck, HiOutlinePencilSquare } from 'react-icons/hi2';
import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { ChangeTimeModal } from './ChangeTimeModal';

type TChangeTimeButtonProps = {
  workerId: string;
  record: TTimeRecord;
  /** Confirmar la salida de un cierre automático (se permite la misma hora): la fecha de su jornada. */
  confirmDate?: string;
};

export const ChangeTimeButton = ({ workerId, record, confirmDate }: TChangeTimeButtonProps) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) =>
        confirmDate ? (
          <ActionButton disabled={readOnly} onClick={openModal}>
            Confirmar salida
            <HiOutlineCheck aria-hidden />
          </ActionButton>
        ) : (
          <ActionButton variant="outline" disabled={readOnly} onClick={openModal}>
            <HiOutlinePencilSquare aria-hidden />
            Corregir
          </ActionButton>
        )
      }
    >
      {(closeModal, isOpen) => <ChangeTimeModal workerId={workerId} record={record} confirmDate={confirmDate} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
