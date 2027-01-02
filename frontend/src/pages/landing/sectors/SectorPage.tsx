import { CenterHero } from '@/components/landing/sections/CenterHero';
import { Compare } from '@/components/landing/sections/Compare';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Faq } from '@/components/landing/sections/Faq';
import { Rows } from '@/components/landing/sections/Rows';
import { Split } from '@/components/landing/sections/Split';
import { Statement } from '@/components/landing/sections/Statement';
import { SectorCards } from '@/components/landing/sectors/SectorCards';
import { SectorWeek } from '@/components/landing/sectors/SectorWeek';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';
import { SECTOR_PAGES, WITH_JORMENDA } from '@/utils/data/landing/sectorPages';

type TSectorPageProps = {
  slug: string;
};

// `/giros/…`: página de consulta, como cada recurso.
export const SectorPage = ({ slug }: TSectorPageProps) => {
  const sector = SECTOR_PAGES[slug];

  return (
    <>
      <CenterHero eyebrow={sector.name} title={sector.title} highlight={sector.highlight} text={sector.text} cta={[TRIAL_CTA, TRIAL_HREF]} more={['Qué dice la ley', '#ley']}>
        <SectorWeek week={sector.week} />
      </CenterHero>
      <Statement id="dato" {...sector.statement} />
      <Rows
        id="ley"
        layout="split"
        title="Qué dice la ley"
        text={
          <>
            Lo que aplica en este giro, <strong>con su artículo</strong>.
          </>
        }
        items={sector.law}
        note="Fuentes: Ley Federal del Trabajo y disposiciones de la STPS sobre el registro electrónico de la jornada (DOF del 16 de diciembre de 2026). Revisa tu caso con tu abogado."
      />
      <Split id="en-jormenda" flip {...sector.split} cta={['Ver precios', '/precios']} />
      <Compare
        id="hoy"
        title="Lo que cambia"
        text={
          <>
            Tu gente trabaja igual. <strong>Cambia lo que queda por escrito.</strong>
          </>
        }
        no={['Como se lleva hoy', sector.today]}
        yes={['Con Jormenda', WITH_JORMENDA]}
      />
      <Faq title={`Dudas de ${sector.name.toLowerCase()}`} description="Lo que más nos preguntan de este giro." items={sector.faq} />
      <SectorCards id="mas-giros" skip={`/giros/${slug}`} />
      <CtaBreaker />
    </>
  );
};
