import { Bento } from '@/components/landing/home/bento/Bento';
import { Connect } from '@/components/landing/home/Connect';
import { BleedPhoto } from '@/components/landing/sections/BleedPhoto';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Lit } from '@/components/landing/sections/Lit';
import { TabbedPhotos } from '@/components/landing/sections/TabbedPhotos';
import { DayDial } from '@/components/landing/home/DayDial';
import { Deadline } from '@/components/landing/home/Deadline';
import { DayBoard } from '@/components/landing/home/DayBoard';
import { Modules } from '@/components/landing/home/modules/Modules';
import { PriceTeaser } from '@/components/landing/home/price-teaser/PriceTeaser';
import { Stats } from '@/components/landing/home/Stats';
import { ATTENDANCE_ITEMS } from '@/utils/data/landing/attendance';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';

// `/`
export const HomePage = () => (
  <>
    <CenterHero
      id="hero"
      eyebrow="Registro electrónico de jornada"
      title="La forma más simple de registrar la jornada de tu gente con"
      highlight="valor de prueba"
      text="Entrada, descansos y salida desde el celular. Si una hora se corrige, queda escrito quién, cuándo y si el trabajador estuvo de acuerdo."
      cta={[TRIAL_CTA, TRIAL_HREF]}
      more={['Ver demo', '/demo']}
    />
    <DayBoard />
    <Lit
      parts={[
        { text: 'Entradas marcadas, descansos anotados, salidas', image: 'sello' },
        {
          text: 'a su hora y correcciones que los dos aceptan. Jormenda guarda la jornada completa, para que ninguna semana termine en discusión con tu gente',
          image: 'estado',
        },
      ]}
    />
    <Modules />
    <Deadline />
    <Stats />
    <TabbedPhotos
      id="asistencia"
      title="Un registro que se adapta a cómo trabaja tu gente"
      text={
        <>
          No todos entran a la misma hora ni por la misma puerta. <strong>Cada persona registra desde su celular</strong> y tú ves la jornada completa, con
          sus descansos y sus cambios.
        </>
      }
      items={ATTENDANCE_ITEMS}
      label="Seleccionar momento de la jornada"
    />
    <Bento />
    <Connect />
    <BleedPhoto
      id="prueba"
      photo="barista"
      alt="Trabajador de una cafetería preparando café"
      art="deal"
      title="Descubre por qué"
      highlight="sirve como prueba"
      text={
        <>
          <strong>La ley le da valor pleno al registro si se acredita que los dos lo acordaron.</strong> El acuerdo se firma aparte; Jormenda guarda cada
          hora, cada cambio y cada respuesta.
        </>
      }
      cta={['Saber más', '/sirve-como-prueba']}
    />
    <DayDial />
    <PriceTeaser />
    <CtaBreaker />
  </>
);
