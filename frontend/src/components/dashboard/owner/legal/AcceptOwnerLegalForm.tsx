import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineArrowRightOnRectangle, HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useOwnerLegal } from '@/hooks/legal/useOwnerLegal';
import { useLogout } from '@/hooks/dashboard/useLogout';
import { AcceptOwnerLegalFormSchema, type TAcceptOwnerLegalForm } from '@/schemas/legal/legal.form.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { LegalDocumentLink } from '@/components/dashboard/legal/LegalDocumentLink';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Checkbox } from '@/components/dashboard/ui/form/Checkbox';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';

export const AcceptOwnerLegalForm = () => {
  const { accept } = useOwnerLegal();
  const logout = useLogout('/iniciar-sesion?rol=dueno');

  const { register, handleSubmit, formState: { errors } } = useForm<TAcceptOwnerLegalForm>({
    resolver: zodResolver(AcceptOwnerLegalFormSchema),
    defaultValues: { acceptPrivacy: false, acceptTerms: false },
  });

  useEffect(() => {
    if (accept.error) toast.error(accept.error, { id: 'accept-legal', toasterId: MODAL_TOASTER_ID });
  }, [accept.error]);

  useEffect(() => {
    if (accept.success) toast.success(accept.success, { id: 'accept-legal' });
  }, [accept.success]);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => accept.handleAccept(data))}>
      <FormSection>
        <div className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-4">
          <div className="flex flex-col gap-2">
            <Checkbox aria-invalid={!!errors.acceptPrivacy} {...register('acceptPrivacy')}>
              Leí y acepto el <LegalDocumentLink to="/aviso-de-privacidad#duenos">aviso de privacidad</LegalDocumentLink>.
            </Checkbox>
            <SpanError message={errors.acceptPrivacy?.message} />
          </div>
          <div className="flex flex-col gap-2">
            <Checkbox aria-invalid={!!errors.acceptTerms} {...register('acceptTerms')}>
              Leí y acepto los <LegalDocumentLink to="/terminos">términos y condiciones</LegalDocumentLink>.
            </Checkbox>
            <SpanError message={errors.acceptTerms?.message} />
          </div>
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" loading={logout.isPending} onClick={() => logout.mutate()}>
          <HiOutlineArrowRightOnRectangle aria-hidden />
          {logout.isPending ? 'Cerrando sesión…' : 'Cerrar sesión'}
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={accept.loading}>
          {accept.loading ? 'Guardando…' : 'Aceptar y continuar'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
