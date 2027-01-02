import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useProfileOwner } from '@/hooks/user/owner/useProfileOwner';
import { UpdateOwnerProfileFormSchema, type TUpdateOwnerProfileForm } from '@/schemas/user/owner/owner.form.schemas';
import type { TOwnerProfile } from '@/schemas/user/owner/owner.schemas';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/dashboard/initials';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { HelpText } from '../../ui/form/HelpText';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { MaskedInput } from '../../ui/form/MaskedInput';
import { SpanError } from '../../ui/form/SpanError';
import { AvatarField } from '../../ui/form/AvatarField';

export const ProfileForm = ({ profile }: { profile: TOwnerProfile }) => {
  const { updateProfile, updateAvatar, deleteAvatar } = useProfileOwner();

  const { register, handleSubmit, formState: { errors } } = useForm<TUpdateOwnerProfileForm>({
    resolver: zodResolver(UpdateOwnerProfileFormSchema),
    defaultValues: { fullName: profile.fullName, phone: profile.phone },
  });

  useEffect(() => {
    if (updateProfile.error) toast.error(updateProfile.error, { id: 'update-profile' });
  }, [updateProfile.error]);

  useEffect(() => {
    if (updateProfile.success) toast.success(updateProfile.success, { id: 'update-profile' });
  }, [updateProfile.success]);

  useEffect(() => {
    if (updateAvatar.error) toast.error(updateAvatar.error, { id: 'update-avatar' });
  }, [updateAvatar.error]);

  useEffect(() => {
    if (updateAvatar.success) toast.success(updateAvatar.success, { id: 'update-avatar' });
  }, [updateAvatar.success]);

  useEffect(() => {
    if (deleteAvatar.error) toast.error(deleteAvatar.error, { id: 'delete-avatar' });
  }, [deleteAvatar.error]);

  useEffect(() => {
    if (deleteAvatar.success) toast.success(deleteAvatar.success, { id: 'delete-avatar' });
  }, [deleteAvatar.success]);

  const onSubmit = (data: TUpdateOwnerProfileForm) => updateProfile.handleUpdateProfile(data);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <AvatarField
          label="Foto"
          initials={getInitials(profile.fullName)}
          currentUrl={getUploadUrl('owners', profile.avatar)}
          help="JPG, PNG o WebP, hasta 10 MB. Se guarda al elegirla."
          uploading={updateAvatar.loading}
          removing={deleteAvatar.loading}
          onSelect={(file) => updateAvatar.handleUpdateAvatar(file)}
          onRemove={() => deleteAvatar.handleDeleteAvatar()}
        />

        <div className="flex flex-col gap-2">
          <Label htmlFor="fullName">Nombre completo</Label>
          <Input id="fullName" autoComplete="name" placeholder="Como aparece en tu identificación" aria-invalid={!!errors.fullName} {...register('fullName')} />
          {errors.fullName ? <SpanError message={errors.fullName.message} /> : <HelpText>Así apareces en los registros y en la app de tu gente.</HelpText>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Teléfono</Label>
          <MaskedInput id="phone" type="tel" mask="phone" defaultValue={profile.phone} autoComplete="tel-national" placeholder="477 318 9902" aria-invalid={!!errors.phone} {...register('phone')} />
          {errors.phone ? <SpanError message={errors.phone.message} /> : <HelpText>10 dígitos. Lo usamos solo para avisos del servicio.</HelpText>}
        </div>
      </FormSection>

      <ActionButton type="submit" loading={updateProfile.loading}>
        {updateProfile.loading ? 'Guardando…' : 'Guardar cambios'}
        <HiOutlineCheck aria-hidden />
      </ActionButton>
    </form>
  );
};
