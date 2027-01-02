import { LegalBlock } from '@/components/landing/legal/LegalBlock';
import { LegalPage } from '@/components/landing/legal/LegalPage';
import { UnderlineLink } from '@/components/landing/ui/buttons/UnderlineLink';
import { IMAGE_CREDITS, MAGNIFIC_ATTRIBUTION, OPEN_LICENSES } from '@/utils/data/landing/credits';

// `/creditos`: una sola atribución para todas las fotos de Magnific, con la lista de dónde sale cada una.
export const CreditsPage = () => (
  <LegalPage
    eyebrow="Licencia y créditos"
    title="De dónde salen"
    highlight="las imágenes"
    updated="2 de enero de 2027"
    intro={<p>Las fotografías del sitio son de Magnific y se acreditan conforme a su licencia. Las pantallas de la app y las ilustraciones son de Jormenda.</p>}
  >
    <LegalBlock title="Fotografías de Magnific">
      <p>
        <UnderlineLink href={MAGNIFIC_ATTRIBUTION.url}>{MAGNIFIC_ATTRIBUTION.text}</UnderlineLink>
      </p>
      <ul className="flex flex-col">
        {IMAGE_CREDITS.map((credit) => (
          <li key={credit.title} className="flex flex-col gap-1 border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0">
            <span className="text-sm font-medium text-main lg:text-base">{credit.title}</span>
            <span className="text-sm lg:text-base">Usada en: {credit.usedIn}</span>
          </li>
        ))}
      </ul>
    </LegalBlock>
    <LegalBlock title="Tipografía e iconos">
      <ul className="flex flex-col">
        {OPEN_LICENSES.map((item) => (
          <li key={item.name} className="flex flex-col gap-1 border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0">
            <UnderlineLink href={item.url} className="w-fit text-sm text-main lg:text-base">
              {item.name}
            </UnderlineLink>
            <span className="text-sm lg:text-base">
              {item.use} · Licencia {item.license}
            </span>
          </li>
        ))}
      </ul>
    </LegalBlock>
  </LegalPage>
);
