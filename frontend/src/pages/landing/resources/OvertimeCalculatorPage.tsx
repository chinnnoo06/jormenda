import { OvertimeCalculator } from '@/components/landing/resources/overtime-calculator/OvertimeCalculator';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { DarkBanner } from '@/components/landing/sections/DarkBanner';
import { Faq } from '@/components/landing/sections/Faq';
import { Rows } from '@/components/landing/sections/Rows';
import { Statement } from '@/components/landing/sections/Statement';
import { OVERTIME_CALC_FAQ, OVERTIME_CALC_LIMITS, OVERTIME_CALC_STEPS } from '@/utils/data/landing/overtimeCalculator';
import { SOURCE_LFT } from '@/utils/data/landing/law';

// `/recursos/calculadora-horas-extra`
export const OvertimeCalculatorPage = () => (
  <>
    <CenterHero
      eyebrow="Calculadora"
      title="Calculadora de"
      highlight="horas extra"
      text="Escribe las horas de cada día y mira cuántas se pagan dobles, cuántas triples y si la semana pasa algún límite. Con la misma regla que usa Jormenda."
      cta={['Calcular mi semana', '#calculadora']}
      more={['Cómo se calcula', '#como-se-calcula']}
    />
    <OvertimeCalculator />
    <Statement id="tope" title="En 2027 la semana máxima baja a" highlight="46 horas" text="Dos menos que en 2026, y seguirá bajando hasta 40 en 2030. Con el mismo turno, cada año hay más horas extra." />
    <Rows id="como-se-calcula" title="Cómo se calcula" text={
        <>
          Día por día, <strong>en orden</strong>, desde el primer día de la semana.
        </>
      } items={OVERTIME_CALC_STEPS} note="Artículos 61, 66 y 68 de la Ley Federal del Trabajo." />
    <DarkBanner
      id="turno"
      title="¿Y si tu turno no cambia?"
      text="La semana legal baja dos horas cada año entre 2027 y 2030. Calcula cuánto te costaría mantener el turno de hoy con todo tu equipo."
      cta={['Calcular el costo', '/horas-extra#costo']}
      art="hours"
    />
    <Rows id="limites" title="Los límites de cada año" text={
        <>
          Cada cifra aplica <strong>desde el 1 de enero</strong> de su año.
        </>
      } items={OVERTIME_CALC_LIMITS} note={`${SOURCE_LFT} Transitorios segundo y cuarto.`} />
    <Faq title="Dudas sobre las horas extra" description="Jornada nocturna, menores, descansos y días de descanso trabajados." items={OVERTIME_CALC_FAQ} />
    <ResourceCards skip="/recursos/calculadora-horas-extra" title="Más recursos" />
    <CtaBreaker title="Que Jormenda haga la cuenta cada semana" />
  </>
);
