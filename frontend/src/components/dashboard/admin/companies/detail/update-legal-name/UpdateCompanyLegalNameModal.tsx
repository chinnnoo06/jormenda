import { Modal } from '../../../../ui/modal/Modal';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { UpdateCompanyLegalNameForm } from './UpdateCompanyLegalNameForm';

type TUpdateCompanyLegalNameModalProps = {
  company: TCompanyForAdmin;
  open: boolean;
  onClose: () => void;
};

export const UpdateCompanyLegalNameModal = ({ company, open, onClose }: TUpdateCompanyLegalNameModalProps) => (
  <Modal open={open} onClose={onClose} title="Cambiar la razón social" description="El cambio queda en la bitácora con su motivo.">
    <UpdateCompanyLegalNameForm companyId={company.id} legalName={company.legalName ?? ''} onSuccess={onClose} onCancel={onClose} />
  </Modal>
);
