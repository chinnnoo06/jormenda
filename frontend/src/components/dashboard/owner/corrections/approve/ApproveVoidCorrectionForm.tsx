import { useEffect } from 'react';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useCorrection } from '@/hooks/workday/correction/useCorrection';
import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';

type TApproveVoidCorrectionFormProps = {
  correction: TCorrection;
  onSuccess: () => void;
  onCancel: () => void;
};

// Anular una jornada: sin campos, solo confirmar.
export const ApproveVoidCorrectionForm = ({ correction, onSuccess, onCancel }: TApproveVoidCorrectionFormProps) => {
  const { approveCorrection } = useCorrection();
  const toastId = `approve-correction-${correction.publicId}`;

  useEffect(() => {
    if (approveCorrection.error) toast.error(approveCorrection.error, { id: toastId, toasterId: MODAL_TOASTER_ID });
  }, [approveCorrection.error, toastId]);

  useEffect(() => {
    if (!approveCorrection.success) return;
    toast.success(approveCorrection.success, { id: toastId });
    onSuccess();
  }, [approveCorrection.success, toastId, onSuccess]);

  return (
    <form
      className="flex w-full flex-col gap-6"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        approveCorrection.handleApproveVoid(correction);
      }}
    >
      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" variant="danger" loading={approveCorrection.loading}>
          {approveCorrection.loading ? 'Anulando…' : 'Anular jornada'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
