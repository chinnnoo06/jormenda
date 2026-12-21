import { HiOutlinePaperAirplane } from 'react-icons/hi2';
import { toast } from 'sonner';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { HelpText } from '../../ui/form/HelpText';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { Notice } from '../../ui/feedback/Notice';

type TEmailFormProps = {
  currentEmail: string;
  pendingEmail?: string;
};

// Cuenta: cambiar el correo con el que entras (solo diseño: la validación y el envío se conectan después).
export const EmailForm = ({ currentEmail, pendingEmail }: TEmailFormProps) => {
  const { pending, wrap } = usePendingSubmit();

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const email = String(new FormData(form).get('new-email') ?? '');
        wrap(() => {
          toast.success('Te mandamos un enlace al correo nuevo', { description: `Ábrelo en ${email} para confirmar el cambio.` });
          form.reset();
        })(undefined);
      }}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="current-email">Correo actual</Label>
        <Input id="current-email" value={currentEmail} disabled readOnly />
        <HelpText>Con él entras a Jormenda y te llegan los avisos.</HelpText>
      </div>
      {pendingEmail && (
        <Notice tone="neutral" title={`Pendiente de confirmar: ${pendingEmail}`}>
          Abre el enlace que te mandamos a ese correo. Vence en 24 horas.
        </Notice>
      )}
      <div className="flex flex-col gap-2">
        <Label htmlFor="new-email">Correo nuevo</Label>
        <Input id="new-email" name="new-email" type="email" inputMode="email" autoComplete="email" placeholder="nombre@tuempresa.mx" />
        <HelpText>Te mandamos un enlace para confirmarlo. Mientras, sigues entrando con el actual.</HelpText>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="email-password">Contraseña actual</Label>
        <PasswordInput id="email-password" autoComplete="current-password" placeholder="Para confirmar que eres tú" />
      </div>
      <ActionButton type="submit" loading={pending}>
        {pending ? 'Enviando…' : 'Enviar enlace'}
        <HiOutlinePaperAirplane aria-hidden />
      </ActionButton>
    </form>
  );
};
