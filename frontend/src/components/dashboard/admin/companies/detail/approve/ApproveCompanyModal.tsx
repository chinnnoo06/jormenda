import { useEffect } from 'react';
import { toast } from 'sonner';
import { ConfirmModal } from '../../../../ui/modal/ConfirmModal';
import { useCompany } from '@/hooks/company/useCompany';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';

type TApproveCompanyModalProps = {
  company: TCompanyForAdmin;
  open: boolean;
  onClose: () => void;
};

// Aprobar solo valida los datos legales: el primer periodo se registra cuando llega el pago.
export const ApproveCompanyModal = ({ company, open, onClose }: TApproveCompanyModalProps) => {
  const { approveCompany } = useCompany({ companyId: company.id });

  useEffect(() => {
    if (approveCompany.error) {
      toast.error(approveCompany.error, { id: 'approve-company' });
      onClose();
    }
    if (approveCompany.success) {
      toast.success(approveCompany.success, { id: 'approve-company' });
      onClose();
    }
  }, [approveCompany.error, approveCompany.success, onClose]);

  return (
    <ConfirmModal
      open={open}
      onOpenChange={(value) => !value && onClose()}
      title="¿Aprobar la empresa?"
      desc="Revisaste la razón social y el RFC en el SAT. El primer periodo se registra cuando llegue el pago."
      confirmText={approveCompany.loading ? 'Aprobando…' : 'Aprobar'}
      disabled={approveCompany.loading}
      handleConfirm={() => approveCompany.handleApproveCompany()}
    />
  );
};
