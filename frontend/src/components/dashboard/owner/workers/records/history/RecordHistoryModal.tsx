import { HiOutlineXMark } from 'react-icons/hi2';
import { useGetRecordCorrections } from '@/hooks/workday/correction/useGetRecordCorrections';
import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { TIME_RECORD_TYPE_LABEL } from '@/utils/data/dashboard/punchLabels';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { Modal } from '@/components/dashboard/ui/modal/Modal';
import { FormSkeleton } from '@/components/dashboard/ui/skeletons/FormSkeleton';
import { CorrectionHistoryItem } from '@/components/dashboard/corrections/CorrectionHistoryItem';

type TRecordHistoryModalProps = {
  record: TTimeRecord;
  companyTimeZone: string;
  open: boolean;
  onClose: () => void;
};

// Las correcciones de una marca (también la salida de una jornada agregada), de la más reciente a la más antigua.
export const RecordHistoryModal = ({ record, companyTimeZone, open, onClose }: TRecordHistoryModalProps) => {
  const { data } = useGetRecordCorrections({ timeRecordId: record.id, enabled: open });

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title="Historial de la marca"
      description={TIME_RECORD_TYPE_LABEL[record.type]}
      footer={
        <ActionButton width="responsive" variant="outline" onClick={onClose}>
          <HiOutlineXMark aria-hidden />
          Cerrar
        </ActionButton>
      }
    >
      {data === undefined ? (
        <FormSkeleton fields={3} />
      ) : data.corrections.length === 0 ? (
        <EmptyState title="Sin correcciones">Esta marca no se ha corregido.</EmptyState>
      ) : (
        <ol className="flex flex-col gap-4">
          {data.corrections.map((correction) => (
            <CorrectionHistoryItem key={correction.publicId} correction={correction} companyTimeZone={companyTimeZone} />
          ))}
        </ol>
      )}
    </Modal>
  );
};
