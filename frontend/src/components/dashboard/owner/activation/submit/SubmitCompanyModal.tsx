import { Modal } from '../../../ui/modal/Modal';
import { FormSkeleton } from '../../../ui/skeletons/FormSkeleton';
import { useGetCompanyFormCatalog } from '@/hooks/catalog/useGetCompanyFormCatalog';
import { useGetCompanyForOwner } from '@/hooks/company/useGetCompanyForOwner';
import { SubmitCompanyForm } from './SubmitCompanyForm';

type TSubmitCompanyModalProps = {
  open: boolean;
  onClose: () => void;
};

export const SubmitCompanyModal = ({ open, onClose }: TSubmitCompanyModalProps) => {
  const { data: company } = useGetCompanyForOwner();
  const { data: catalog } = useGetCompanyFormCatalog();
  const rejected = company?.validationStatus === 'rejected';

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={rejected ? 'Corrige tus datos' : 'Activa tu cuenta'}
      description="Con estos datos validamos tu empresa en el SAT antes de contratar. Suele tardar menos de un día hábil."
    >
      {company && catalog ? <SubmitCompanyForm company={company} states={catalog.states} onSuccess={onClose} onCancel={onClose} /> : <FormSkeleton fields={5} />}
    </Modal>
  );
};
