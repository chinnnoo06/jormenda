import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { Sectors } from '@/components/landing/sections/Sectors';
import { Split } from '@/components/landing/sections/Split';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';

// `/giros`
export function SectorsPage() {
  return (
    <>
      <PhotoHero eyebrow="Giros" title="Cada giro tiene su jornada" text="Empezamos por el transporte porque es donde más falta hace. Los demás vienen después; si el tuyo está aquí, escríbenos." photo="comercio" alt="Encargada de un local con delantal y brazos cruzados" cta={[TRIAL_CTA, TRIAL_HREF]} more={['Ver transporte', '/giros/transporte']} />
      <Lit>Turnos partidos, madrugadas, obra, mostrador. Cambia el lugar y cambia la hora. La pregunta es la misma: ¿cuánto trabajó cada quien?</Lit>
      <Split id="transporte" photo="conductor" alt="Conductor al volante de su unidad" art="clock" title="Transporte" text="El primero. Operadores que salen de madrugada, esperan en andén y no pasan por la oficina." cta={['Ver transporte', '/giros/transporte']} />
      <Split id="general" flip photo="oficina" alt="Hombre en una reunión de trabajo" art="week" title="Oficinas, talleres y servicios" text="Horarios más parejos, pero las mismas preguntas: a qué hora entró, cuánto descansó y si hubo horas extra." cta={['Ver oficinas y talleres', '/giros/oficinas']} />
      <Split id="restaurantes" photo="cocinero" alt="Cocinero preparando comida" art="correction" title="Restaurantes y comercio" text="Turnos partidos, descansos entre servicios y cambios de último minuto. Lo que se ajusta queda con su motivo." cta={['Ver restaurantes', '/giros/restaurantes']} />
      <Split id="hogar" flip photo="limpieza" alt="Cubeta con artículos de limpieza en una cocina" art="deal" title="Trabajo del hogar" text="Una relación de confianza también merece un registro claro. Las dos partes ven las mismas horas." />
      <Sectors />
      <CtaBreaker />
    </>
  );
}
