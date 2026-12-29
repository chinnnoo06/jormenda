import { ArtCards } from '@/components/landing/sections/ArtCards';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { Split } from '@/components/landing/sections/Split';
import { TrialSection } from '@/components/landing/trial/TrialSection';
import { SiteLink } from '@/components/landing/ui/SiteLink';
import { TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { SIZES, SOURCE_STPS } from '@/utils/data/landing/law';
import { TRIAL_CTA } from '@/utils/data/landing/pricing';
import { SIZE_PAGES } from '@/utils/data/landing/sizePages';

// `/empresas/…`
export function CompanySizePage({ slug }: { slug: string }) {
  const s = { ...SIZE_PAGES[slug], law: SIZES.find((z) => z.slug === slug)! };
  const facts = [
    ['Tu fecha', s.law.date, s.law.id === '1' ? 'Las micro empresas están exceptuadas' : 'Registro electrónico obligatorio'],
    ['Tu precio', s.price, 'Todas las funciones incluidas'],
    ['Tu prioridad', s.priority[0], s.priority[1]],
  ];
  return (
    <>
      <PhotoHero eyebrow={s.size} title={s.title} text={s.text} photo={s.photo} alt={s.alt} cta={[TRIAL_CTA, '#prueba']} more={['Ver demo', '/demo']} />
      <section className="landing-shell mt-16 md:mt-24">
        <dl className={cn('grid gap-16 lg:grid-cols-3 lg:gap-24', TABLET)}>
          {facts.map(([name, big, small], i) => (
            <div key={name} data-fact className={cn('flex flex-col rounded-landing-card-sm p-26 md:rounded-landing-card md:p-40', i ? 'bg-white' : 'bg-landing-brand text-white')}>
              <dt className={cn('text-[calc(1.6*var(--landing-rem))]/[1.3] font-medium md:text-[calc(1.8*var(--landing-rem))]/[1.3]', i && 'text-landing-brand')}>{name}</dt>
              <dd className="mt-30 flex flex-1 flex-col justify-end md:mt-60">
                <span className="text-[calc(2.8*var(--landing-rem))]/[1.12] font-semibold tracking-[-0.02em] text-balance md:text-[calc(3.6*var(--landing-rem))]/[1.1]">{big}</span>
                <span className={cn('mt-12 text-[calc(1.6*var(--landing-rem))]/[1.4] md:text-[calc(1.8*var(--landing-rem))]/[1.4]', i && 'text-landing-mute-strong')}>{small}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-18 text-[calc(1.3*var(--landing-rem))]/[1.5] text-landing-mute-strong md:text-[calc(1.5*var(--landing-rem))]">Hay excepciones por actividad. {SOURCE_STPS}</p>
      </section>
      <Lit>{s.lit}</Lit>
      <ArtCards title="Así te ayuda Jormenda" items={s.cards} />
      <Split {...s.split} cta={['Calcular mis horas extra', '/horas-extra#costo']} />
      <Faq title="Dudas para tu tamaño" items={s.faq} />
      <nav aria-label="Otros tamaños" className="landing-shell mt-96 md:mt-180">
        <h2 className="text-[calc(2.2*var(--landing-rem))]/[1.2] font-semibold md:text-[calc(2.8*var(--landing-rem))]/[1.2]">¿Son más o son menos?</h2>
        <ul className="mt-20 flex flex-wrap gap-12 md:mt-30 md:gap-16">
          {Object.entries(SIZE_PAGES).filter(([, o]) => o.size !== s.size).map(([slug, o]) => (
            <li key={slug}><SiteLink href={`/empresas/${slug}`} className="flex h-50 items-center rounded-full bg-white px-24 text-[calc(1.6*var(--landing-rem))] font-semibold transition-colors landing-hover:bg-landing-brand landing-hover:text-white md:h-64 md:px-34 md:text-[calc(1.9*var(--landing-rem))] md:max-lg:h-84 md:max-lg:text-[calc(2.6*var(--landing-rem))]">{o.size}</SiteLink></li>
          ))}
        </ul>
      </nav>
      <TrialSection />
    </>
  );
}
