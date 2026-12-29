import { Board } from '@/components/landing/sections/Board';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Compare } from '@/components/landing/sections/Compare';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { Split } from '@/components/landing/sections/Split';
import { Timeline } from '@/components/landing/sections/Timeline';
import { VideoBanner } from '@/components/landing/sections/VideoBanner';
import { TrialSection } from '@/components/landing/trial/TrialSection';
import { HOW_FAQ, HOW_STEPS } from '@/utils/data/landing/howItWorks';
import { TRIAL_CTA } from '@/utils/data/landing/pricing';

// `/como-funciona`
export function HowItWorksPage() {
  return (
    <>
      <CenterHero eyebrow="Cómo funciona" title="De la entrada al reporte," mark="sin papel" text="Das de alta a tu equipo. Tu gente registra desde el celular. Tú tienes la jornada completa, con cada corrección a la vista." cta={[TRIAL_CTA, '#prueba']} more={['Ver demo', '/demo']}>
        <Board pieces={['week', 'phone', 'correction']} />
      </CenterHero>
      <Lit>Tu gente ve la hora actual y un botón, nada más. Tú ves quién trabajó, cuánto y qué falta por aceptar. Y los dos miran el mismo registro.</Lit>
      <Timeline
        title="Cinco pasos y queda listo"
        steps={HOW_STEPS}
      />
      <Split id="equipo" photo="oficina-dos" alt="Dos personas revisando una computadora portátil" art="team" title="Tu equipo, en un solo panel" text="Agregas a cada persona con su nombre y su usuario. No necesitan correo." points={['Quién ya empezó y quién está en pausa', 'Qué correcciones faltan por aceptar', 'Operadores, almacén y oficina, juntos']} />
      <Split id="registro" flip photo="celular-sonrisa" alt="Mujer sonriendo mientras usa su celular en la mesa de trabajo" art="clock" title="Un botón y la hora actual" text="Entrada, descansos y salida desde el celular que ya tienen. Se abre en el navegador y se puede agregar a la pantalla de inicio." points={['Sin comprar un checador', 'Sin correo ni capacitación larga']} />
      <Split id="jornadas" photo="almacen" alt="Pasillo de un almacén con anaqueles" art="hours" title="Las horas se suman solas" text="Ves las horas ordinarias y extra de cada quien frente al límite de la semana, antes de que toque pagar." cta={['Ver horas extra', '/horas-extra']} />
      <Compare
        title="El mismo día, de dos maneras"
        no={['En papel o por mensaje', ['Hojas sueltas que se firman semanas después', 'Horas que se cambian sin que nadie lo note', 'Reconstruir de memoria cuando alguien pregunta']]}
        yes={['Con Jormenda', ['Cada entrada queda registrada en ese momento', 'Cada cambio lleva autor, motivo y respuesta', 'El reporte ya está hecho cuando lo piden']]}
      />
      <VideoBanner />
      <Faq
        title="Dudas para empezar"
        items={HOW_FAQ}
      />
      <TrialSection />
    </>
  );
}
