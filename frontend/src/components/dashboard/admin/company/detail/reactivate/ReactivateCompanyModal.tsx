import { useEffect } from 'react';
import { toast } from 'sonner';
import { ConfirmModal } from '../../../../ui/modal/ConfirmModal';
import { useCompany } from '@/hooks/company/useCompany';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';

type TReactivateCompanyModalProps = {
  company: TCompanyForAdmin;
  open: boolean;
  onClose: () => void;
};

export const ReactivateCompanyModal = ({ company, open, onClose }: TReactivateCompanyModalProps) => {
  const { reactivateCompany } = useCompany({ companyId: company.id });

  useEffect(() => {
    if (reactivateCompany.error) {
      toast.error(reactivateCompany.error, { id: 'reactivate-company' });
      onClose();
    }
    if (reactivateCompany.success) {
      toast.success(reactivateCompany.success, { id: 'reactivate-company' });
      onClose();
    }
  }, [reactivateCompany.error, reactivateCompany.success, onClose]);

  return (
    <ConfirmModal
      open={open}
      onOpenChange={(value) => !value && onClose()}
      title="¿Reactivar la empresa?"
      desc="El dueño y su gente vuelven a entrar de inmediato."
      confirmText={reactivateCompany.loading ? 'Reactivando…' : 'Reactivar'}
      disabled={reactivateCompany.loading}
      handleConfirm={() => reactivateCompany.handleReactivateCompany()}
    />
  );
};
