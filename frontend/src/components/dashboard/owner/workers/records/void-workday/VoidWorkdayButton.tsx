import { useOutletContext } from 'react-router';
import { HiOutlineNoSymbol } from 'react-icons/hi2';
import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { formatRecordTime } from '@/utils/formatDate';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { VoidWorkdayModal } from './VoidWorkdayModal';

type TVoidWorkdayButtonProps = {
  workerId: string;
  /** La entrada de la jornada. */
  record: TTimeRecord;
  companyTimeZone: string;
  /** Con varias jornadas en el día, el botón dice de qué entrada es. */
  withTime?: boolean;
};

export const VoidWorkdayButton = ({ workerId, record, companyTimeZone, withTime = false }: TVoidWorkdayButtonProps) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="danger" disabled={readOnly} onClick={openModal}>
          <HiOutlineNoSymbol aria-hidden />
          Anular jornada
          {withTime && ` de las ${formatRecordTime(record.time, record.timeZone, companyTimeZone)}`}
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <VoidWorkdayModal workerId={workerId} record={record} companyTimeZone={companyTimeZone} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
