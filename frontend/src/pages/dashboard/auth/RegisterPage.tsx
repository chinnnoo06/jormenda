import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useState } from 'react';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { AuthResult } from '@/components/dashboard/auth/AuthResult';
import { RegisterForm } from '@/components/dashboard/auth/register/RegisterForm';
import { ResendVerifyEmailButton } from '@/components/dashboard/auth/ResendVerifyEmailButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { useGetCompanyFormCatalog } from '@/hooks/catalog/useGetCompanyFormCatalog';
import { useGetPricingCatalog } from '@/hooks/catalog/useGetPricingCatalog';

export const RegisterPage = () => {
  const [sentTo, setSentTo] = useState('');

  // El catálogo se adelanta aquí; el paso de empresa lo toma de la caché.
  useGetCompanyFormCatalog();
  const { data: pricing } = useGetPricingCatalog();
  const trialDays = pricing?.trial.days ?? 15;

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
          Te mandamos un enlace a <strong className="font-medium text-main">{sentTo}</strong>. Al confirmarlo empieza tu prueba gratis de {trialDays} días y ya puedes entrar a tu panel.
        </p>
      </AuthResult>
    );
  }

  return (
    <>
      <AuthHeading
        title="Crea tu cuenta"
        before={<Badge tone="primary">{trialDays} días gratis</Badge>}
        description="Sin tarjeta y sin datos fiscales. Cuando quieras contratar, capturas los datos legales de tu empresa."
      />
      <RegisterForm onSuccess={setSentTo} />
    </>
  );
};
