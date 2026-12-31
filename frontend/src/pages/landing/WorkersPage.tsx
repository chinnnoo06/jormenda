import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { ArtCards } from '@/components/landing/sections/ArtCards';
import { Compare } from '@/components/landing/sections/Compare';
import { Duo } from '@/components/landing/sections/Duo';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { Split } from '@/components/landing/sections/Split';
import { WORKERS_CARDS, WORKERS_FAQ } from '@/utils/data/landing/workers';

// `/trabajadores`
export function WorkersPage() {
  return (
    <>
      <PhotoHero eyebrow="Para trabajadores" title="Tus horas también son tuyas" text="Registras tu jornada desde tu celular y ves lo mismo que ve tu patrón. Si alguien cambia una hora, te enteras y respondes." photo="celular-mujer" alt="Mujer usando su celular de pie" cta={['Ver demo', '/demo']} more={['Cómo se registra', '#dia']} link={['Iniciar sesión', '/iniciar-sesion?rol=trabajador']} />
      <Lit>Llegaste temprano, te quedaste tarde y al final nadie se acuerda igual. Aquí queda escrito para los dos.</Lit>
      <ArtCards
        id="dia"
        title="Tu día, en tres toques"
        items={WORKERS_CARDS}
      />
      <Split photo="celular-hombre" alt="Hombre revisando su celular" art="correction" title="Si cambian una hora, tú respondes" text="Ves qué decía antes, qué dice ahora y por qué. Aceptas el cambio o dices que no estás de acuerdo." points={['La hora original no se borra', 'Tu respuesta queda guardada', 'Un desacuerdo no se puede esconder']} />
      <Split flip photo="tabla-registro" alt="Persona firmando una hoja sobre una mesa" art="deal" title="Primero lo lees, luego lo aceptas" text="Antes de tu primer registro ves cómo funciona y qué se guarda. Queda la fecha en que lo aceptaste." cta={['Qué dice la ley', '/ley']} />
      <Duo photo="obra-casco" alt="Trabajador con casco y chaleco frente a una obra" a="Lo que trabajas" b="Queda escrito" />
      <Compare
        title="Lo que conviene saber"
        no={['Jormenda no', ['Decide cuánto te pagan', 'Resuelve un desacuerdo: eso lo ven tú y tu patrón', 'Te cobra: la cuenta la paga la empresa']]}
        yes={['Tú sí puedes', ['Ver tus horas cuando quieras', 'Responder a cada corrección', 'Pedir que se aclare un error: las reglas de la STPS te dan 15 días desde el registro']]}
      />
      <Faq
        title="Dudas de trabajadores"
        items={WORKERS_FAQ}
      />
      <CtaBreaker title={['¿Tu trabajo lo necesita?', 'Enséñale Jormenda']} />
    </>
  );
}
