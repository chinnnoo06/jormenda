import { LinkButton } from '@/components/landing/ui/buttons/LinkButton';
import { Reveal } from '@/components/landing/ui/Reveal';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';
import { useGetPricingCatalog } from '@/hooks/catalog/useGetPricingCatalog';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { getFounderPerks } from '@/utils/data/landing/pricingPage';
import { formatLocalDate } from '@/utils/formatDate';
import { fadeUpScale } from '@/utils/motion/reveal';

const FOUNDER_URL = `${CONTACT_WHATSAPP.url}?text=${encodeURIComponent('Hola, quiero ser una de las empresas fundadoras de Jormenda.')}`;

// La oferta de fundadoras, con sus cifras del backend. Solo mientras siga abierta (quedan lugares y no pasó la fecha).
export const Founders = () => {
  const { data: pricing } = useGetPricingCatalog({ throwOnError: false });
  const founder = pricing?.founder;
  if (!founder?.isOpen) return null;

  const deadline = formatLocalDate(founder.deadline);

  return (
    <section id="fundadoras" className="mx-auto mt-24 w-full max-w-[1600px] px-4 lg:mt-32 lg:px-8">
      <Reveal variants={fadeUpScale} className="flex flex-col gap-8 rounded-3xl bg-main p-6 text-on-brand lg:p-12">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-medium text-on-brand/80 lg:text-base">Quedan {founder.spotsLeft} de {founder.spots} lugares · hasta el {deadline}</p>
          <SectionTitle tone="light">Precio de fundadora</SectionTitle>
          <p className="max-w-3xl text-base text-balance text-on-brand/80 lg:text-lg">
            Las primeras {founder.spots} empresas cuyo primer pago se registre a más tardar el {deadline} entran solas, sin códigos.
          </p>
        </div>
        <ul className="grid gap-8 md:grid-cols-3">
          {getFounderPerks(founder).map((perk) => (
            <li key={perk.title} className="flex flex-col gap-2 border-t border-on-brand/30 pt-4">
              <SectionTitle size="card" tone="light">{perk.title}</SectionTitle>
              <p className="text-sm text-on-brand/80 lg:text-base">{perk.text}</p>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-4 small:flex-row small:items-center">
          <LinkButton href={FOUNDER_URL} width="responsive">Quiero ser fundadora</LinkButton>
          <p className="text-sm text-on-brand/80 lg:text-base">Tu precio de fundadora sale en la calculadora.</p>
        </div>
      </Reveal>
    </section>
  );
};
