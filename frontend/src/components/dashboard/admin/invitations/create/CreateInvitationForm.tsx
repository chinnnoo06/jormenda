import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useInvitation } from '@/hooks/company/invitation/useInvitation';
import { CreateInvitationFormSchema, type TCreateInvitationForm } from '@/schemas/company/invitation/invitation.form.schemas';
import { MODAL_TOASTER_ID } from '@/utils/toast';
import { ActionButton } from '../../../ui/buttons/ActionButton';
import { FormSection } from '../../../ui/form/FormSection';
import { HelpText } from '../../../ui/form/HelpText';
import { Input } from '../../../ui/form/Input';
import { Label } from '../../../ui/form/Label';
import { SpanError } from '../../../ui/form/SpanError';

type TCreateInvitationFormProps = {
  onSuccess: (link: string) => void;
  onCancel: () => void;
};

export const CreateInvitationForm = ({ onSuccess, onCancel }: TCreateInvitationFormProps) => {
  const { createInvitation } = useInvitation();

  const { register, handleSubmit, formState: { errors } } = useForm<TCreateInvitationForm>({
    resolver: zodResolver(CreateInvitationFormSchema),
    defaultValues: { recipientNote: '' },
  });

  useEffect(() => {
    if (createInvitation.error) toast.error(createInvitation.error, { id: 'create-invitation', toasterId: MODAL_TOASTER_ID });
  }, [createInvitation.error]);

  useEffect(() => {
    if (createInvitation.success && createInvitation.link) {
      toast.success(createInvitation.success, { id: 'create-invitation', toasterId: MODAL_TOASTER_ID });
      onSuccess(createInvitation.link);
    }
  }, [createInvitation.success, createInvitation.link, onSuccess]);

  const onSubmit = (data: TCreateInvitationForm) => createInvitation.handleCreateInvitation(data);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="recipientNote">¿Para quién es?</Label>
          <Input id="recipientNote" autoComplete="off" placeholder="Ej. Panadería La Espiga · por WhatsApp" aria-invalid={!!errors.recipientNote} {...register('recipientNote')} />
          {errors.recipientNote ? <SpanError message={errors.recipientNote.message} /> : <HelpText>Opcional. Solo la ves tú, para saber a quién se envió.</HelpText>}
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={createInvitation.loading}>
          {createInvitation.loading ? 'Generando…' : 'Generar enlace'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
