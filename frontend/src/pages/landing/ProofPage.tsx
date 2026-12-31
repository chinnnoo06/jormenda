import { ArtCards } from '@/components/landing/sections/ArtCards';
import { Compare } from '@/components/landing/sections/Compare';
import { DarkBanner } from '@/components/landing/sections/DarkBanner';
import { Duo } from '@/components/landing/sections/Duo';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { Split } from '@/components/landing/sections/Split';
import { TrialSection } from '@/components/landing/trial/TrialSection';
import { SOURCE_LFT } from '@/utils/data/landing/law';
import { TRIAL_CTA } from '@/utils/data/landing/pricing';
import { PROOF_CARDS, PROOF_FAQ } from '@/utils/data/landing/proof';
import { cn } from '@/utils/cn';
import { LANDING_SHELL } from '@/components/landing/ui/styles';

// `/sirve-como-prueba`
export function ProofPage() {
  return (
    <>
      <PhotoHero eyebrow="Sirve como prueba" title="El registro que los dos aceptaron" text="Si trabajador y patrón acuerdan el registro, ese registro puede valer como prueba. Jormenda construye ese acuerdo desde el primer día." photo="platica" alt="Encargada conversando con un trabajador" cta={[TRIAL_CTA, '#prueba']} more={['Qué dice la ley', '/ley#prueba']} art="correction" />
      <Lit>Una hora en una hoja se puede cambiar sin que nadie lo note. Aquí no: queda escrito quién la cambió, cuándo, por qué y si el trabajador estuvo de acuerdo.</Lit>
      <Split id="acuerdo" photo="celular-pareja" alt="Dos personas revisando juntas un celular" art="deal" title="Empieza con un acuerdo" text="Antes de su primer registro, el trabajador lee cómo funciona y lo acepta. Queda la fecha y la versión que aceptó." />
      <Split id="correcciones" flip photo="cocina-pase" alt="Cocineros trabajando en la línea de una cocina" art="correction" title="Las correcciones se responden" text="Todos nos equivocamos al marcar. Tú corriges con un motivo y el trabajador acepta o impugna." points={['La hora original se queda a la vista', 'Si no está de acuerdo, la marca «en desacuerdo» no se puede esconder']} />
      <Duo photo="obra-equipo" alt="Trabajadores con casco y chaleco reunidos" a="Nada se borra" b="Todo se responde" />
      <ArtCards
        title="Lo que queda guardado"
        items={PROOF_CARDS}
        id="bitacora"
      />
      <DarkBanner id="reporte" title="Listo cuando te lo pidan" text="El registro sale ordenado por persona y por fecha, con tu empresa identificada y los cambios a la vista." cta={[TRIAL_CTA, '#prueba']} art="folder" />
      <Compare
        title="Un registro firme empieza por hablar claro"
        no={['Lo que no te prometemos', ['Que ganarás un juicio: quien decide es la autoridad', 'Que con una app ya cumples con todo', 'Un sello oficial: la STPS publicó reglas, no una lista de aplicaciones', 'Vigilar a tu gente']]}
        yes={['Lo que sí hace Jormenda', ['Reúne mejor evidencia que una hoja sin firmar', 'Ayuda a documentar la jornada de cada persona', 'Muestra las mismas horas a las dos partes', 'Deja constancia de cada acuerdo y desacuerdo']]}
      />
      <p className={cn(LANDING_SHELL, 'mt-4.5 text-[13px]/[1.5] text-secondary md:text-[15px]')}>{SOURCE_LFT}</p>
      <Faq
        title="Dudas sobre la prueba"
        items={PROOF_FAQ}
      />
      <TrialSection />
    </>
  );
}
