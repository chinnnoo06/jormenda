import { Link } from 'react-router';
import { useGetPricingCatalog } from '@/hooks/catalog/useGetPricingCatalog';
import { cn } from '@/utils/cn';
import { SIZES, SOURCE_STPS } from '@/utils/data/landing/law';
import { SIZE_PAGES } from '@/utils/data/landing/sizePages';
import { monthlyCents, pesosFromCents } from '@/utils/landing/pricing';

type TSizeFactsProps = {
  slug: string;
};

// Los tres datos del tamaño, como pieza de la portada: su fecha, su precio (del catálogo del backend) y su prioridad.
// Sin catálogo, el precio manda a /precios en vez de mostrar una cifra.
export const SizeFacts = ({ slug }: TSizeFactsProps) => {
  const { data: pricing } = useGetPricingCatalog({ throwOnError: false });
  const page = SIZE_PAGES[slug];
  const law = SIZES.find((size) => size.slug === slug);
  const [from, to] = page.seats;

  const low = pricing ? monthlyCents(pricing.tiers, from) : null;
  const high = pricing ? monthlyCents(pricing.tiers, to) : null;
  const isBase = from === 1;
  const price = low === null || high === null ? null : isBase ? `${pesosFromCents(high)} al mes` : `De ${pesosFromCents(low)} a ${pesosFromCents(high)} al mes`;
  const last = pricing?.tiers.at(-1)?.maxWorkers;
  const priceNote = isBase ? `En total, de 1 a ${to} lugares` : last === to ? `Más de ${to} lugares, precio a la medida` : `Según los lugares que contrates`;

  const facts = [
    { name: 'Tu fecha', big: law?.date ?? '', small: isBase ? 'Los centros de 1 a 10 personas están exceptuados' : 'Registro electrónico obligatorio' },
    { name: 'Tu precio', big: price, small: priceNote },
    { name: 'Tu prioridad', big: page.priority[0], small: page.priority[1] },
  ];

  return (
    <div className="flex flex-col gap-4">
      <dl className="grid gap-4 lg:grid-cols-3">
        {facts.map((fact, i) => (
          <div key={fact.name} className={cn('flex flex-col gap-12 rounded-3xl p-6 text-left lg:p-12', i ? 'bg-card' : 'bg-brand text-on-brand')}>
            <dt className={cn('text-base font-medium lg:text-lg', i ? 'text-brand' : 'text-on-brand')}>{fact.name}</dt>
            <dd className="mt-auto flex flex-col gap-2">
              {fact.big ? (
                <span className="text-2xl leading-tight font-semibold tracking-tight text-balance lg:text-4xl">{fact.big}</span>
              ) : (
                <Link to="/precios" className="text-2xl leading-tight font-semibold tracking-tight transition-colors duration-300 hover:text-brand lg:text-4xl">
                  Calcúlalo en Precios
                </Link>
              )}
              <span className={cn('text-sm lg:text-base', i ? 'text-secondary' : 'text-on-brand/80')}>{fact.small}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-secondary lg:text-base">Precios en pesos mexicanos, más IVA. Hay excepciones por actividad. {SOURCE_STPS}</p>
    </div>
  );
};
