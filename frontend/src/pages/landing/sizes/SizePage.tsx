import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Faq } from '@/components/landing/sections/Faq';
import { Rows } from '@/components/landing/sections/Rows';
import { Split } from '@/components/landing/sections/Split';
import { Statement } from '@/components/landing/sections/Statement';
import { SizeCards } from '@/components/landing/sizes/SizeCards';
import { SizeFacts } from '@/components/landing/sizes/SizeFacts';
import { SOURCE_STPS } from '@/utils/data/landing/law';
import { TRIAL_CTA, TRIAL_HREF } from '@/utils/data/landing/pricing';
import { SIZE_PAGES } from '@/utils/data/landing/sizePages';

type TSizePageProps = {
  slug: string;
};

// `/empresas/…`: página de consulta, como cada giro.
export const SizePage = ({ slug }: TSizePageProps) => {
  const size = SIZE_PAGES[slug];

  return (
    <>
      <CenterHero eyebrow={size.size} title={size.title} highlight={size.highlight} text={size.text} cta={[TRIAL_CTA, TRIAL_HREF]} more={['Qué te toca', '#que-te-toca']}>
        <SizeFacts slug={slug} />
      </CenterHero>
      <Statement id="fecha" {...size.statement} />
      <Rows
        id="que-te-toca"
        layout="split"
        title="Qué te toca"
        text={
          <>
            Lo que aplica a tu tamaño, <strong>con su fuente</strong>.
          </>
        }
        items={size.duties}
        note={`${SOURCE_STPS} Ley Federal del Trabajo. Revisa tu caso con tu abogado.`}
      />
      <Split id="en-jormenda" flip {...size.split} cta={['Calcular mis horas extra', '/horas-extra#costo']} />
      <Faq title="Dudas para tu tamaño" description="Lo que más nos preguntan las empresas de tu tamaño." items={size.faq} />
      <SizeCards id="otros-tamanos" skip={`/empresas/${slug}`} />
      <CtaBreaker />
    </>
  );
};
