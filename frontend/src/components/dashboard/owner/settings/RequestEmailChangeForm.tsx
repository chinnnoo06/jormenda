import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useProfileOwner } from '@/hooks/user/owner/useProfileOwner';
import { RequestEmailChangeFormSchema, type TRequestEmailChangeForm } from '@/schemas/user/user.form.schemas';
import { EmailForm } from '../../settings/forms/EmailForm';

type TRequestEmailChangeFormProps = {
  currentEmail: string;
  pendingEmail: string | null;
};

export const RequestEmailChangeForm = ({ currentEmail, pendingEmail }: TRequestEmailChangeFormProps) => {
  const { requestEmailChange } = useProfileOwner();

  const { register, handleSubmit, getValues, reset, formState: { errors } } = useForm<TRequestEmailChangeForm>({
    resolver: zodResolver(RequestEmailChangeFormSchema),
    defaultValues: { email: '', currentPassword: '' },
  });

  useEffect(() => {
    if (requestEmailChange.error) toast.error(requestEmailChange.error, { id: 'request-email-change' });
  }, [requestEmailChange.error]);

  useEffect(() => {
    if (requestEmailChange.success) {
      toast.success(requestEmailChange.success, { id: 'request-email-change', description: `Ábrelo en ${getValues('email')} para confirmar el cambio.` });
      reset();
    }
  }, [requestEmailChange.success, getValues, reset]);

  const onSubmit = (data: TRequestEmailChangeForm) => requestEmailChange.handleRequestEmailChange(data);

  return <EmailForm currentEmail={currentEmail} pendingEmail={pendingEmail} register={register} errors={errors} onSubmit={handleSubmit(onSubmit)} loading={requestEmailChange.loading} />;
};
