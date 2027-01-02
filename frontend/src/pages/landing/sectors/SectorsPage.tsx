import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Duo } from '@/components/landing/sections/Duo';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { SectorCards } from '@/components/landing/sectors/SectorCards';
import { Sectors } from '@/components/landing/sectors/Sectors';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';

// `/giros`
export const SectorsPage = () => (
  <>
    <PhotoHero
      eyebrow="Giros"
      title="Cada giro tiene su jornada"
      text="El registro es el mismo para todos: entrada, descansos y salida. Lo que cambia es cómo trabaja tu gente."
      photo="comercio"
      alt="Encargada de un local con delantal y brazos cruzados"
      cta={[TRIAL_CTA, TRIAL_HREF]}
      more={['Ver los giros', '#giros']}
    />
    <Lit>Turnos partidos, madrugadas, obra, mostrador. Cambia el lugar y cambia la hora. La pregunta es la misma: ¿cuánto trabajó cada quien?</Lit>
    <SectorCards />
    <Duo photo="almacen" alt="Pasillo de un almacén con anaqueles" a="Un solo registro" b="Para cualquier giro" />
    <Sectors />
    <CtaBreaker title="Empieza hoy, sea cual sea tu giro" />
  </>
);
