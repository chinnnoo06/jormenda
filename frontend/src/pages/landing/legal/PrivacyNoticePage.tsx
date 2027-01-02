import { LegalBlock } from '@/components/landing/legal/LegalBlock';
import { LegalPage } from '@/components/landing/legal/LegalPage';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import { CONTACT_EMAIL } from '@/utils/data/contact';

// `/aviso-de-privacidad`: las tres versiones juntas, porque el footer no sabe quién lo ve y cada quien llega con su ancla.
// Texto provisional. Contacto se queda aquí como texto fijo; dueños y trabajadores traerán el vigente de
// GET /api/legal/privacy-notice?audience=owner|worker.
export const PrivacyNoticePage = () => (
  <LegalPage
    eyebrow="Aviso de privacidad"
    title="Qué hacemos"
    highlight="con tus datos"
    updated="2 de enero de 2027"
    intro={<p>Hay un aviso para cada quien: para quien nos escribe o pide la demo, para el dueño de una empresa y para sus trabajadores. Texto provisional: la versión definitiva se publica aquí antes del lanzamiento.</p>}
  >
    <LegalBlock id="contacto" title="Para quien nos contacta o pide la demo">
      <p>
        <strong>Responsable.</strong> Jormenda, en Guadalajara, Jalisco, México, es responsable de los datos que nos dejas en este sitio. Para cualquier tema de tus datos, escríbenos a{' '}
        <UnderlineLink href={CONTACT_EMAIL.href}>{CONTACT_EMAIL.address}</UnderlineLink>.
      </p>
      <p>
        <strong>Qué datos pedimos.</strong> Al pedir la demo: tu nombre, correo, teléfono, empresa, cuántas personas trabajan contigo y tu giro. El formulario de contacto no guarda nada: arma tu mensaje y abre WhatsApp, y solo nos llega si tú lo mandas.
      </p>
      <p>
        <strong>Para qué los usamos.</strong> Para mandarte el enlace de la demo, saber si lo abriste, contactarte para darle seguimiento y enviarte información de Jormenda. Si ya no quieres recibirla, pídenoslo y dejamos de escribirte.
      </p>
      <p>
        <strong>Con quién se comparten.</strong> No los vendemos ni los rentamos. El correo de la demo sale por nuestro proveedor de correo, y lo que escribes por WhatsApp sigue las condiciones de WhatsApp.
      </p>
      <p>
        <strong>Tus derechos.</strong> Puedes pedir acceso, rectificación, cancelación u oposición (derechos ARCO) escribiéndonos al mismo correo.
      </p>
    </LegalBlock>
    <LegalBlock id="duenos" title="Para dueños de empresa">
      <p>Jormenda es responsable de los datos de la cuenta del dueño: su nombre, correo, teléfono y los datos de su empresa. Los acepta al registrarse y puede consultar la versión que aceptó en Ajustes › Documentos legales.</p>
      <p>El aviso completo se publica aquí antes del lanzamiento.</p>
    </LegalBlock>
    <LegalBlock id="trabajadores" title="Para trabajadores">
      <p>De los datos de cada trabajador, el responsable es su patrón y Jormenda es el encargado: los guarda y los trata por cuenta del patrón. El trabajador acepta este aviso al activar su cuenta.</p>
      <p>El aviso completo se publica aquí antes del lanzamiento.</p>
    </LegalBlock>
    <LegalBlock title="Cambios a este aviso">
      <p>Cuando cambie, publicamos una versión nueva en esta misma página. Si tienes una cuenta, la app te pide aceptarla antes de seguir.</p>
    </LegalBlock>
  </LegalPage>
);
