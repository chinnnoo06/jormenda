import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Duo } from '@/components/landing/sections/Duo';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { Rows } from '@/components/landing/sections/Rows';
import { Split } from '@/components/landing/sections/Split';
import { ABOUT_VALUES } from '@/utils/data/landing/about';

// `/nosotros`
export function AboutPage() {
  return (
    <>
      <PhotoHero eyebrow="Nosotros" title="Un registro justo para las dos partes" text="Queremos que cualquier negocio en México pueda llevar la jornada de su gente de forma sencilla y con valor como prueba." photo="obra-casco" alt="Trabajador con casco y chaleco frente a una obra" cta={['Hablemos', '/contacto']} />
      <Lit>Las opciones de siempre son sistemas de recursos humanos enormes o relojes en la pared. Faltaba algo más simple y, sobre todo, algo que se pudiera demostrar después.</Lit>
      <Split photo="platica" alt="Encargada conversando con un trabajador" art="log" title="Por qué existe Jormenda" text="La reforma pide un registro electrónico de la jornada. Empezamos por el transporte y vamos a crecer hacia otros giros conforme avance la regulación." cta={['Leer la reforma sin jerga', '/ley']} />
      <Rows title="En qué creemos" items={ABOUT_VALUES} />
      <Duo photo="barista" alt="Trabajador de una cafetería preparando café" a="Hecho en México" b="Para quien trabaja" />
      <CtaBreaker />
    </>
  );
}
