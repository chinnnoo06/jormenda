import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Duo } from '@/components/landing/sections/Duo';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { VideoBanner } from '@/components/landing/sections/VideoBanner';

// `/recursos`
export const ResourcesPage = () => (
  <>
    <PhotoHero
      eyebrow="Recursos"
      title="Herramientas para"
      highlight="llevar bien la jornada"
      text="Guías, calculadoras y formatos. Gratis y sin dejar tus datos."
      photo="tabla-registro"
      alt="Trabajador con chaleco llenando un registro en papel"
      cta={['Ver los recursos', '#recursos']}
      more={['Calcular horas extra', '/recursos/calculadora-horas-extra']}
    />
    <Lit>La ley cambia cada año. Aquí están las reglas explicadas, las fechas que importan y las cuentas hechas, para que nada te tome por sorpresa.</Lit>
    <ResourceCards />
    <Duo photo="celular-mayor" alt="Hombre mayor consultando su celular en un sillón" a="Gratis" b="Sin dejar tus datos" />
    <VideoBanner />
    <CtaBreaker />
  </>
);
