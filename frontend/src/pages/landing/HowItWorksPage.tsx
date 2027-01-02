import { BleedPhoto } from '@/components/landing/sections/BleedPhoto';
import { Board } from '@/components/landing/sections/Board';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Compare } from '@/components/landing/sections/Compare';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoBand } from '@/components/landing/sections/PhotoBand';
import { Split } from '@/components/landing/sections/Split';
import { Timeline } from '@/components/landing/how-it-works/Timeline';
import { VideoBanner } from '@/components/landing/sections/VideoBanner';
import { HOW_FAQ, HOW_STEPS } from '@/utils/data/landing/howItWorks';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';

// `/como-funciona`
export function HowItWorksPage() {
  return (
    <>
      <CenterHero
        eyebrow="Cómo funciona"
        title="De la entrada al reporte,"
        highlight="sin papel"
        text="Das de alta a tu equipo. Tu gente registra desde el celular. Tú tienes la jornada completa, con cada corrección a la vista."
        cta={[TRIAL_CTA, TRIAL_HREF]}
        more={['Ver demo', '/demo']}
      >
        <Board pieces={['week', 'phone', 'correction']} />
      </CenterHero>
      <Lit>Tu gente ve la hora actual y un botón, nada más. Tú ves quién trabajó, cuánto y qué falta por aceptar. Y los dos miran el mismo registro.</Lit>
      <Timeline
        title="Cinco pasos y queda listo"
        text={
          <>
            Tú das de alta a tu equipo y <strong>cada persona entra con su propio usuario</strong>.
          </>
        }
        steps={HOW_STEPS}
      />
      <BleedPhoto
        id="equipo"
        photo="oficina-dos"
        alt="Dos personas revisando una computadora portátil"
        art="team"
        title="Tu equipo, en"
        highlight="un solo panel"
        text={
          <>
            Agregas a cada persona con su nombre y su usuario. <strong>No necesitan correo.</strong>
          </>
        }
        points={['Quién ya empezó y quién está en pausa', 'Qué correcciones faltan por aceptar', 'Operadores, almacén y oficina, juntos']}
      />
      <PhotoBand
        id="registro"
        photo="celular-sonrisa"
        alt="Mujer sonriendo mientras usa su celular en la mesa de trabajo"
        art="clock"
        title="Un botón y la hora actual"
        text="Entrada, descansos y salida desde el celular que ya tienen. Se abre en el navegador y se puede agregar a la pantalla de inicio, sin comprar un checador."
      />
      <Compare
        title="El mismo día, de dos maneras"
        text={
          <>
            Tu gente trabaja igual. <strong>Cambia lo que haces tú al final de la semana.</strong>
          </>
        }
        no={['Con checador o en papel', ['Un aparato que se compra, se instala y se descompone', 'Hojas que alguien pasa a una tabla cada semana', 'Horas extra que se descubren el día de pago']]}
        yes={['Con Jormenda', ['El celular que ya trae cada quien', 'Las horas ordinarias y extra, sumadas al momento', 'Los avisos antes de llegar al límite de la semana']]}
      />
      <Split
        id="jornadas"
        photo="almacen"
        alt="Pasillo de un almacén con anaqueles"
        art="hours"
        title="Las horas se suman solas"
        text="Ves las horas ordinarias y extra de cada quien frente al límite de la semana, antes de que toque pagar."
        cta={['Ver horas extra', '/horas-extra']}
      />
      <VideoBanner />
      <Faq title="Dudas para empezar" description="Qué necesitas, cuánto se tarda tu gente y qué pasa si alguien olvida marcar." items={HOW_FAQ} />
      <CtaBreaker title="Tu equipo puede registrar desde mañana" />
    </>
  );
}
