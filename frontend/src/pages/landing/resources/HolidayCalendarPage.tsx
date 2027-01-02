import { HolidayList } from '@/components/landing/resources/holiday-calendar/HolidayList';
import { HolidaysInJormenda } from '@/components/landing/resources/holiday-calendar/HolidaysInJormenda';
import { YearCalendar } from '@/components/landing/resources/holiday-calendar/YearCalendar';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Rows } from '@/components/landing/sections/Rows';
import { Statement } from '@/components/landing/sections/Statement';
import { CALENDAR_HOLIDAY_WORK, CALENDAR_REFORM } from '@/utils/data/landing/holidayCalendar';

// `/recursos/calendario-laboral-2027`
export const HolidayCalendarPage = () => (
  <>
    <CenterHero
      eyebrow="Guía"
      title="Calendario laboral"
      highlight="2027"
      text="Los siete días de descanso obligatorio, qué pasa si alguien trabaja uno y las fechas de la reforma que conviene tener a la mano."
      cta={['Agregar a mi calendario', '/landing/recursos/calendario-laboral-2027.ics']}
      more={['Cómo lo toma Jormenda', '#jormenda']}
    >
      <YearCalendar />
    </CenterHero>
    <HolidayList />
    <Statement id="triple" title="Quien trabaja un festivo cobra" highlight="el triple" text="Salario doble por el servicio, además del salario que ya le toca por ese día de descanso. Artículo 75 de la Ley Federal del Trabajo." />
    <Rows id="festivo-trabajado" title="Si alguien trabaja un festivo"
      text={
        <>
          Se decide con tiempo y <strong>nadie pierde su salario</strong>.
        </>
      }
      items={CALENDAR_HOLIDAY_WORK} note="Artículos 74 y 75 de la Ley Federal del Trabajo." />
    <HolidaysInJormenda />
    <Rows id="reforma" title="Fechas de la reforma" text={
        <>
          Cada cifra aplica <strong>desde el 1 de enero</strong> de su año.
        </>
      } items={CALENDAR_REFORM} note="Reforma a la Ley Federal del Trabajo (DOF, 1 de mayo de 2026) y reglas de la STPS (DOF, 16 de diciembre de 2026)." />
    <ResourceCards skip="/recursos/calendario-laboral-2027" title="Más recursos" />
    <CtaBreaker title="Lleva la jornada en orden todo el año" />
  </>
);
