import { Checklist } from '@/components/landing/resources/checklist/Checklist';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Split } from '@/components/landing/sections/Split';
import { WhenTool } from '@/components/landing/sections/WhenTool';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';

// `/recursos/lista-de-preparacion`
export const ChecklistPage = () => (
  <>
    <CenterHero
      eyebrow="Guía"
      title="Prepárate en"
      highlight="siete pasos"
      text="Lo que conviene resolver antes de que el registro electrónico sea obligatorio para ti. Marca lo que ya tienes."
      cta={['¿Cuándo me toca?', '#cuando']}
    >
      <Checklist />
    </CenterHero>
    <WhenTool />
    <Split
      id="jormenda"
      photo="obra-planos"
      alt="Persona con casco y chaleco revisando un plano en una obra"
      art="hours"
      title="Con Jormenda, buena parte ya está resuelta"
      text="Los datos, el sistema y las correcciones vienen en la app. Tú confirmas tu fecha, firmas el acuerdo y defines cómo registrar si falla la red."
      points={[
        'Pide la CURP y el puesto de cada persona al darla de alta',
        'Pone la hora sola, no borra nada y exporta en PDF, Excel y CSV',
        'Cada trabajador marca, consulta y pide correcciones desde su celular',
        'Avisa cuando una semana se acerca al límite del año',
      ]}
      cta={[TRIAL_CTA, TRIAL_HREF]}
    />
    <ResourceCards skip="/recursos/lista-de-preparacion" title="Más recursos" />
    <CtaBreaker title="Prepárate con tiempo. Empieza con Jormenda" />
  </>
);
