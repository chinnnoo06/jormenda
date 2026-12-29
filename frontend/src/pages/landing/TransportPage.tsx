import { ArtCards } from '@/components/landing/sections/ArtCards';
import { Duo } from '@/components/landing/sections/Duo';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { Split } from '@/components/landing/sections/Split';
import { VideoBanner } from '@/components/landing/sections/VideoBanner';
import { TrialSection } from '@/components/landing/trial/TrialSection';
import { TRIAL, TRIAL_CTA } from '@/utils/data/landing/pricing';
import { TRANSPORT_CARDS, TRANSPORT_FAQ } from '@/utils/data/landing/transport';

// `/transporte`
export function TransportPage() {
  return (
    <>
      <PhotoHero eyebrow="Transporte" title="La jornada de tu operador no pasa por la oficina" text="Un checador en la pared no sirve para quien trabaja en ruta. Con Jormenda, tu operador registra desde su celular." photo="conductor" alt="Conductor al volante de su unidad" cta={[TRIAL_CTA, '#prueba']} more={['Ver demo', '/demo']} />
      <Lit>Sale de madrugada, espera en andén y duerme lejos. Su jornada también merece quedar bien escrita.</Lit>
      <ArtCards
        title="Hecho para el trabajo en ruta"
        items={TRANSPORT_CARDS}
      />
      <VideoBanner />
      <Split photo="anden" alt="Remolque estacionado en el andén de una bodega" art="hours" title="Sabes cuántas horas lleva, no cuántas crees" text="Las horas de la semana se suman solas y se comparan con el límite del año." points={['Horas ordinarias y extra por persona', 'Correcciones con motivo y respuesta', 'Reporte por persona y por fecha']} cta={['Sirve como prueba', '/sirve-como-prueba']} />
      <Duo photo="almacen" alt="Pasillo de un almacén con anaqueles" a="Sin checador" b="Sin papel" />
      <Faq
        title="Dudas de transporte"
        items={TRANSPORT_FAQ}
      />
      <TrialSection title={`Pruébalo ${TRIAL.days} días con tu flota`} text="Empieza con unos cuantos operadores y todas las funciones." />
    </>
  );
}
