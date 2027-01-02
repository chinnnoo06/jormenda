import { LegalBlock } from '@/components/landing/legal/LegalBlock';
import { LegalPage } from '@/components/landing/legal/LegalPage';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';

// `/terminos`: el contrato de uso del dueño (el trabajador no acepta términos). Texto provisional: después traerá el vigente de
// GET /api/legal/terms.
export const TermsPage = () => (
  <LegalPage
    eyebrow="Términos y condiciones"
    title="Cómo funciona"
    highlight="el servicio"
    updated="2 de enero de 2027"
    intro={<p>Lo que aceptas al crear la cuenta de tu empresa en Jormenda. Texto provisional: la versión definitiva se publica aquí antes del lanzamiento.</p>}
  >
    <LegalBlock title="El servicio">
      <p>Jormenda registra la jornada de tu gente (entrada, descansos y salida), calcula las horas ordinarias y extra y muestra avisos cuando alguien se acerca a los límites de la ley. Los registros no se borran: cada corrección queda escrita con su motivo.</p>
    </LegalBlock>
    <LegalBlock title="Avisos informativos">
      <p>Estos avisos son informativos. El cumplimiento de la normativa de cada giro es responsabilidad del patrón. Jormenda no bloquea a nadie por los límites legales ni garantiza el cumplimiento, y el pago estimado es bruto e informativo: el cálculo de la nómina es tuyo.</p>
    </LegalBlock>
    <LegalBlock title="La cuenta">
      <p>Una cuenta tiene un dueño, una zona horaria, un día de inicio de semana y sus lugares contratados. Tú das de alta a tus trabajadores y cuidas el acceso a tu cuenta.</p>
    </LegalBlock>
    <LegalBlock title="Prueba, precios y pago">
      <p>
        La prueba gratis empieza al confirmar tu correo. Para seguir, activas tu cuenta con tus datos legales y pagas tus lugares; los precios están en <UnderlineLink href="/precios">Precios</UnderlineLink> y no incluyen IVA. Si no pagas, la cuenta queda primero solo en consulta y después bloqueada, pero tus datos no se borran.
      </p>
    </LegalBlock>
    <LegalBlock title="Datos de tus trabajadores">
      <p>
        Sobre los datos de tus trabajadores, tú eres el responsable y Jormenda el encargado. Cómo los tratamos está en el <UnderlineLink href="/aviso-de-privacidad#trabajadores">aviso de privacidad</UnderlineLink>.
      </p>
    </LegalBlock>
    <LegalBlock title="Información legal del sitio">
      <p>Lo que publicamos sobre la ley y la reforma es orientativo y no sustituye la asesoría de un abogado.</p>
    </LegalBlock>
    <LegalBlock title="Cambios a estos términos">
      <p>Cuando cambien, publicamos una versión nueva en esta página y la app te pide aceptarla antes de seguir.</p>
    </LegalBlock>
  </LegalPage>
);
