import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { OvertimeCalculator } from '@/components/landing/resources/OvertimeCalculator';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { DarkBanner } from '@/components/landing/sections/DarkBanner';
import { LANDING_SHELL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { SOURCE_LFT } from '@/utils/data/landing/law';

// `/recursos/calculadora-horas-extra`
export function OvertimeCalculatorPage() {
  return (
    <>
      <CenterHero eyebrow="Calculadora" title="Calculadora de" mark="horas extra" text="Escribe una semana y mira cuántas horas se pagan dobles y cuántas triples." />
      <section id="calculadora" className={cn(LANDING_SHELL, 'mt-11 md:mt-20')}>
        <OvertimeCalculator />
        <p className={cn('mt-5 max-w-275 text-[15px]/[1.45] text-secondary md:text-[16px]/[1.45]')}>Es una estimación para jornada diurna, antes de impuestos y sin primas ni días festivos. Usa los artículos 66 y 68 de la Ley Federal del Trabajo. {SOURCE_LFT} Consulta tu caso con tu contador o abogado.</p>
      </section>
      <DarkBanner title="¿Y si tu turno no cambia?" text="La semana legal baja dos horas cada año entre 2027 y 2030. Calcula cuánto te costaría mantener el turno de hoy con todo tu equipo." cta={['Calcular el costo', '/horas-extra#costo']} art="hours" />
      <ResourceCards skip="/recursos/calculadora-horas-extra" title="Más recursos" />
      <CtaBreaker />
    </>
  );
}
