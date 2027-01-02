import { BleedPhoto } from '@/components/landing/sections/BleedPhoto';
import { Compare } from '@/components/landing/sections/Compare';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Duo } from '@/components/landing/sections/Duo';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { Split } from '@/components/landing/sections/Split';
import { TabbedPhotos } from '@/components/landing/sections/TabbedPhotos';
import { WORKERS_DAY, WORKERS_FAQ } from '@/utils/data/landing/workers';

// `/trabajadores`
export const WorkersPage = () => (
  <>
    <PhotoHero
      eyebrow="Para trabajadores"
      title="Tus horas también son tuyas"
      text="Registras tu jornada desde tu celular y ves lo mismo que ve tu patrón. Si alguien cambia una hora, te enteras y respondes."
      photo="celular-mujer"
      alt="Mujer usando su celular de pie"
      cta={['Ver demo', '/demo']}
      more={['Cómo se registra', '#dia']}
      link={['Iniciar sesión', '/iniciar-sesion?rol=trabajador']}
    />
    <Lit>Llegaste temprano, te quedaste tarde y al final nadie se acuerda igual. Aquí queda escrito para los dos.</Lit>
    <TabbedPhotos
      id="dia"
      title="Tu día, en tres toques"
      text={
        <>
          Llegas, descansas y terminas. <strong>La hora la pone el sistema</strong>, no la que alguien anote después.
        </>
      }
      items={WORKERS_DAY}
      label="Seleccionar momento del día"
    />
    <Split
      id="cambios"
      photo="celular-hombre"
      alt="Hombre revisando su celular"
      art="correction"
      title="Si cambian una hora, tú respondes"
      text="Ves qué decía antes, qué dice ahora y por qué. Aceptas el cambio o dices que no estás de acuerdo."
      points={['La hora original no se borra', 'Tu respuesta queda guardada', 'Un desacuerdo no se puede esconder']}
    />
    <Duo photo="obra-casco" alt="Trabajador con casco y chaleco frente a una obra" a="Lo que trabajas" b="Queda escrito" />
    <BleedPhoto
      id="tus-horas"
      flip
      photo="celular-pareja"
      alt="Dos personas revisando juntas un celular"
      art="hours"
      title="Ves lo mismo que"
      highlight="tu patrón"
      text={
        <>
          <strong>Tus horas de hoy, tu semana y tu historial.</strong> Si falta una marca, la pides desde tu celular.
        </>
      }
      points={['Tienes 15 días para pedir una corrección', 'Tu historial se abre aunque no tengas señal', 'Lo descargas en PDF o CSV']}
      cta={['Qué dice la ley', '/ley']}
    />
    <Compare
      title="Lo que conviene saber"
      text={
        <>
          La app es de la empresa, pero <strong>tus horas las ves tú</strong>.
        </>
      }
      no={['Jormenda no', ['Decide cuánto te pagan', 'Resuelve un desacuerdo: eso lo ven tú y tu patrón', 'Te cobra: la cuenta la paga la empresa']]}
      yes={['Tú sí puedes', ['Ver tus horas cuando quieras', 'Responder a cada corrección', 'Pedir que se aclare un error: las reglas de la STPS te dan 15 días desde el registro']]}
    />
    <Faq title="Dudas de trabajadores" description="Cómo entras, qué haces si olvidas marcar y qué ve tu patrón." items={WORKERS_FAQ} />
    <CtaBreaker title="¿Tu trabajo lo necesita? Enséñaselo a tu patrón" />
  </>
);
