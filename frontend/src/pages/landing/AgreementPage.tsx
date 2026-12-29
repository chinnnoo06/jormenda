import { CtaBreaker } from '@/components/landing/home/CtaBreaker';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Rows } from '@/components/landing/sections/Rows';
import { Split } from '@/components/landing/sections/Split';
import { AGREEMENT_CLAUSES, AGREEMENT_ROWS } from '@/utils/data/landing/agreement';

// `/recursos/acuerdo-de-registro`
export function AgreementPage() {
  return (
    <>
      <CenterHero eyebrow="Formato" title="El acuerdo que hace" mark="valer el registro" text="El registro electrónico hace prueba plena si se acredita que lo acordaron las dos partes. Este modelo es un punto de partida para ponerlo por escrito." cta={['Descargar en Word', '/landing/recursos/acuerdo-registro-jornada.docx']}>
        <div aria-hidden="true" className="relative mt-44 flex h-420 justify-center overflow-hidden rounded-landing-card-sm bg-linear-to-b from-landing-badge to-landing-lilac pt-34 md:mt-80 md:h-620 md:rounded-landing-card md:pt-70">
          <div className="h-700 w-[86%] max-w-760 rounded-t-[calc(1.2*var(--landing-rem))] bg-white p-26 shadow-[0_calc(1*var(--landing-rem))_calc(5*var(--landing-rem))_rgba(33,26,28,0.14)] md:p-70 md:max-lg:max-w-1000">
            <p className="text-[calc(1.8*var(--landing-rem))]/[1.25] font-semibold text-balance md:text-[calc(2.8*var(--landing-rem))]/[1.2]">Acuerdo para el registro electrónico de la jornada</p>
            <ol className="mt-20 grid gap-x-40 md:mt-36 md:grid-cols-2">
              {AGREEMENT_CLAUSES.map((c, i) => (
                <li key={c} className="border-t border-landing-line py-10 text-[calc(1.4*var(--landing-rem))]/[1.3] font-semibold md:py-18 md:text-[calc(1.8*var(--landing-rem))]/[1.3] md:max-lg:text-[calc(2.2*var(--landing-rem))]">{i + 1}. {c}<span className="mt-10 h-6 w-[88%] rounded-full bg-landing-icon-bg max-md:hidden md:block" /><span className="mt-8 h-6 w-[62%] rounded-full bg-landing-icon-bg max-md:hidden md:block" /></li>
              ))}
            </ol>
          </div>
        </div>
      </CenterHero>
      <Rows
        title="Lo que deja por escrito"
        items={AGREEMENT_ROWS}
        note="Es un ejemplo general basado en el artículo 132, fracción XXXIV, de la LFT y en las disposiciones de la STPS (DOF, 16 de diciembre de 2026). Adáptalo a tu empresa y revísalo con tu abogado antes de firmarlo."
      />
      <Split photo="platica" alt="Encargada conversando con un trabajador" art="deal" title="En Jormenda, el acuerdo va desde el inicio" text="La persona lee cómo se registra su jornada y lo acepta al activar su cuenta. Queda la fecha y la versión que aceptó." cta={['Sirve como prueba', '/sirve-como-prueba#acuerdo']} />
      <ResourceCards skip="/recursos/acuerdo-de-registro" title="Más recursos" />
      <CtaBreaker />
    </>
  );
}
