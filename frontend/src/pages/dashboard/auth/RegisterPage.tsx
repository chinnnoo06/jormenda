import { FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { RegisterForm } from '@/components/dashboard/auth/register/RegisterForm';
import { ResendVerifyEmailButton } from '@/components/dashboard/auth/ResendVerifyEmailButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Spinner } from '@/components/dashboard/ui/feedback/Spinner';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { useCheckInvitation } from '@/hooks/company/invitation/useCheckInvitation';
import { useGetCompanyFormCatalog } from '@/hooks/catalog/useGetCompanyFormCatalog';

export const RegisterPage = () => {
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';
  const [sentTo, setSentTo] = useState('');

  // El catálogo se pide junto con la invitación; el paso de empresa lo toma de la caché.
  useGetCompanyFormCatalog();
  const invitation = useCheckInvitation({ token });

  if (sentTo) {
    return (
      <AuthResult tone="mail" title="Revisa tu correo para confirmar tu cuenta" actions={
          <>
            <ResendVerifyEmailButton email={sentTo} />
            <LinkButton href="/iniciar-sesion" variant="outline" width="full">Ir a iniciar sesión<HiOutlineArrowRight aria-hidden /></LinkButton>
          </>
        }
      >
        <p>
          Te mandamos un enlace a <strong className="font-medium text-main">{sentTo}</strong>. Al confirmarlo, revisamos los datos de tu empresa y te avisamos cuando quede lista para operar.
        </p>
      </AuthResult>
    );
  }

  if (token === '' || invitation.data === false) {
    return (
      <AuthResult
        tone="expired"
        title="Esta invitación no es válida o ya venció"
        actions={
          <>
            <LinkButton href="https://wa.me/" width="full"><FaWhatsapp aria-hidden />Escribir por WhatsApp</LinkButton>
            <LinkButton href="/iniciar-sesion" variant="outline" width="full">Iniciar sesión<HiOutlineArrowRight aria-hidden /></LinkButton>
          </>
        }
      >
        <p>Las invitaciones duran 72 horas y solo se usan una vez. Revisa que copiaste el enlace completo o escríbenos por WhatsApp y te mandamos una nueva.</p>
      </AuthResult>
    );
  }

  if (invitation.isPending) return <Spinner label="Revisando tu invitación…" />;

  return (
    <>
      <AuthHeading title="Registra tu empresa" before={<Badge tone="active">Invitación válida</Badge>}>
        Lo llenas una sola vez. Revisamos tus datos y te avisamos cuando tu empresa quede lista para operar.
      </AuthHeading>
      <RegisterForm token={token} onSuccess={setSentTo} />
    </>
  );
};
