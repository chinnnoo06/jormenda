import { ReformCost } from '@/components/landing/overtime/ReformCost';
import { BigNumbers } from '@/components/landing/sections/BigNumbers';
import { Board } from '@/components/landing/sections/Board';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoBand } from '@/components/landing/sections/PhotoBand';
import { Rows } from '@/components/landing/sections/Rows';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import { SOURCE_LFT } from '@/utils/data/landing/law';
import { OVERTIME_FAQ, OVERTIME_PAY, OVERTIME_ROWS } from '@/utils/data/landing/overtimePage';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';

// `/horas-extra`
export const OvertimePage = () => (
  <>
    <CenterHero
      eyebrow="Horas extra"
      title="Sabes cuántas son"
      highlight="antes de pagarlas"
      text="La semana legal baja cada año y el mismo turno de hoy va a generar más horas extra. Jormenda las suma por persona mientras todavía puedes ajustar."
      cta={[TRIAL_CTA, TRIAL_HREF]}
      more={['Calcular mi caso', '#costo']}
    >
      <Board pieces={['hours', 'extra', 'totals']} />
    </CenterHero>
    <Lit>Un turno de 48 horas era normal en 2026. En 2027 ya son dos horas extra por persona, cada semana.</Lit>
    <ReformCost />
    <PhotoBand
      id="limite"
      photo="cocinero"
      alt="Cocinero preparando comida"
      art="extra"
      title="Ves quién va cerca del límite"
      text="Las horas de la semana se suman solas con cada entrada y cada salida. Si alguien va justo, cambias el turno a tiempo."
      cta={['Ver cómo funciona', '/como-funciona']}
    />
    <BigNumbers
      id="pago"
      title="Cómo se pagan"
      text={
        <>
          Primero dobles, luego triples, <strong>y nunca más de 12 horas en un día</strong>.
        </>
      }
      items={OVERTIME_PAY}
      note={
        <>
          Artículos 66 y 68 de la Ley Federal del Trabajo y transitorio cuarto. {SOURCE_LFT} ¿Solo quieres la cuenta de una semana?{' '}
          <UnderlineLink href="/recursos/calculadora-horas-extra">Usa la calculadora</UnderlineLink>
        </>
      }
    />
    <Rows
      id="aparte"
      title="Y también se pagan aparte"
      text={
        <>
          Tres pagos que <strong>no son horas extra</strong>, pero se suman a la semana.
        </>
      }
      items={OVERTIME_ROWS}
      note="Artículos 71, 73 y 75 de la Ley Federal del Trabajo. La estimación de arriba no incluye estos pagos."
    />
    <Faq title="Dudas de horas extra" description="Lo que más nos preguntan sobre el pago y los límites." items={OVERTIME_FAQ} />
    <CtaBreaker title="Que ninguna hora extra te tome por sorpresa" />
  </>
);
