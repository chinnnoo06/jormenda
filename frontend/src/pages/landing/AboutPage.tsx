import { AboutContact } from '@/components/landing/about/AboutContact';
import { BleedPhoto } from '@/components/landing/sections/BleedPhoto';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Duo } from '@/components/landing/sections/Duo';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { TabbedPhotos } from '@/components/landing/sections/TabbedPhotos';
import { ABOUT_VALUES } from '@/utils/data/landing/about';

// `/nosotros`
export const AboutPage = () => (
  <>
    <PhotoHero
      eyebrow="Nosotros"
      title="Un registro justo para las dos partes"
      text="Queremos que cualquier negocio en México pueda llevar la jornada de su gente de forma sencilla y con valor como prueba."
      photo="obra-casco"
      alt="Trabajador con casco y chaleco frente a una obra"
      cta={['Hablemos', '/contacto']}
      more={['En qué creemos', '#valores']}
    />
    <Lit>Las opciones de siempre son sistemas de recursos humanos enormes o relojes en la pared. Faltaba algo más simple y, sobre todo, algo que se pudiera demostrar después.</Lit>
    <BleedPhoto
      id="por-que"
      photo="platica"
      alt="Encargada conversando con un trabajador"
      art="log"
      title="Por qué existe"
      highlight="Jormenda"
      text={
        <>
          La reforma pide un registro electrónico, pero el valor no está solo en cumplir: <strong>está en calcular bien las horas extra y tener evidencia</strong>,
          estés obligado o no.
        </>
      }
      cta={['Leer la reforma sin jerga', '/ley']}
    />
    <TabbedPhotos
      id="valores"
      title="En qué creemos"
      text={
        <>
          Seis ideas que <strong>deciden cada pantalla</strong>.
        </>
      }
      items={ABOUT_VALUES}
      label="Seleccionar un valor"
    />
    <Duo photo="barista" alt="Trabajador de una cafetería preparando café" a="Hecho en México" b="Para quien trabaja" />
    <AboutContact />
    <CtaBreaker />
  </>
);
