import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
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
        <div aria-hidden="true" className="relative mt-11 flex h-105 justify-center overflow-hidden rounded-landing-card-sm bg-linear-to-b from-brand/15 to-brand/10 pt-8.5 md:mt-20 md:h-155 md:rounded-landing-card md:pt-17.5">
          <div className="h-175 w-[86%] max-w-190 rounded-t-[12px] bg-card p-6.5 shadow-[0_10px_50px_rgba(33,26,28,0.14)] md:p-17.5">
            <p className="text-[18px]/[1.25] font-semibold text-balance md:text-[28px]/[1.2]">Acuerdo para el registro electrónico de la jornada</p>
            <ol className="mt-5 grid gap-x-10 md:mt-9 md:grid-cols-2">
              {AGREEMENT_CLAUSES.map((c, i) => (
                <li key={c} className="border-t border-line py-2.5 text-[14px]/[1.3] font-semibold md:py-4.5 md:text-[18px]/[1.3]">{i + 1}. {c}<span className="mt-2.5 h-1.5 w-[88%] rounded-full bg-surface max-md:hidden md:block" /><span className="mt-2 h-1.5 w-[62%] rounded-full bg-surface max-md:hidden md:block" /></li>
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
