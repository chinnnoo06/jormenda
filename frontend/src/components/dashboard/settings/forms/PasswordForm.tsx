import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { HelpText } from '../../ui/form/HelpText';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';

// Contraseña: actual, nueva y confirmación (solo diseño: la validación y el envío se conectan después).
export const PasswordForm = () => {
  const { pending, wrap } = usePendingSubmit();

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        wrap(() => {
          toast.success('Cambiamos tu contraseña');
          form.reset();
        })(undefined);
      }}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="current-password">Contraseña actual</Label>
        <PasswordInput id="current-password" autoComplete="current-password" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="new-password">Contraseña nueva</Label>
        <PasswordInput id="new-password" autoComplete="new-password" />
        <HelpText>De 8 a 72 caracteres. Usa una que no uses en otro lado.</HelpText>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="confirm-password">Repite la contraseña nueva</Label>
        <PasswordInput id="confirm-password" autoComplete="new-password" />
      </div>
      <ActionButton type="submit" loading={pending}>
        {pending ? 'Cambiando…' : 'Cambiar contraseña'}
        <HiOutlineCheck aria-hidden />
      </ActionButton>
    </form>
  );
};
