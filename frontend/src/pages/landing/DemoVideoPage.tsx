import { useSearchParams } from 'react-router';
import { DemoPlayer } from '@/components/landing/demo/DemoPlayer';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { useGetDemoVideo } from '@/hooks/demo-request/useGetDemoVideo';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';
import { getFileUrl } from '@/utils/files';

const TEXT = 'Cómo registra su jornada tu gente, cómo se corrige una hora y cómo queda el reporte. Puedes volver a este enlace las veces que quieras.';

// `/demo/video?token=`: el enlace que llega al correo. Cada visita cuenta como una vista.
export const DemoVideoPage = () => {
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';
  const { data, isError } = useGetDemoVideo({ token });

  if (token === '' || data?.status === 'invalid') {
    return (
      <>
        <CenterHero eyebrow="Demo en video" title="Este enlace" highlight="no es válido" text="Puede que se haya copiado incompleto. Pide la demo otra vez y te mandamos un enlace nuevo a tu correo." cta={['Pedir la demo', '/demo#formulario']} />
        <CtaBreaker />
      </>
    );
  }

  if (isError) {
    return (
      <>
        <CenterHero eyebrow="Demo en video" title="No pudimos cargar" highlight="la demo" text="Revisa tu conexión y vuelve a abrir el enlace. Si sigue sin cargar, escríbenos." cta={['Escribir por WhatsApp', CONTACT_WHATSAPP.url]} />
        <CtaBreaker />
      </>
    );
  }

  const firstName = data?.fullName.trim().split(/\s+/)[0];

  return (
    <>
      <CenterHero eyebrow="Demo en video" title={firstName ? `${firstName}, mira` : 'Mira'} highlight="Jormenda por dentro" text={TEXT} cta={[TRIAL_CTA, TRIAL_HREF]}>
        {data ? <DemoPlayer src={getFileUrl(data.video)} /> : <div aria-hidden="true" className="aspect-video animate-pulse rounded-3xl bg-surface" />}
      </CenterHero>
      <CtaBreaker />
    </>
  );
};
