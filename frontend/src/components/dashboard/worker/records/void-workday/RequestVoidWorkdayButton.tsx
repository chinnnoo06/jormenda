import { useOutletContext } from 'react-router';
import { HiOutlineNoSymbol } from 'react-icons/hi2';
import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { formatRecordTime } from '@/utils/formatDate';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { ModalTrigger } from '@/components/dashboard/ui/modal/ModalTrigger';
import { RequestVoidWorkdayModal } from './RequestVoidWorkdayModal';

type TRequestVoidWorkdayButtonProps = {
  /** La entrada de la jornada. */
  record: TTimeRecord;
  companyTimeZone: string;
  /** Con varias jornadas en el día, el botón dice de qué entrada es. */
  withTime?: boolean;
};

export const RequestVoidWorkdayButton = ({ record, companyTimeZone, withTime = false }: TRequestVoidWorkdayButtonProps) => {
  const readOnly = useOutletContext<boolean>();

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant="danger" disabled={readOnly} onClick={openModal}>
          <HiOutlineNoSymbol aria-hidden />
          Solicitar anular jornada
          {withTime && ` de las ${formatRecordTime(record.time, record.timeZone, companyTimeZone)}`}
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => <RequestVoidWorkdayModal record={record} companyTimeZone={companyTimeZone} open={isOpen} onClose={closeModal} />}
    </ModalTrigger>
  );
};
