import { Link } from 'react-router';
import { ArtCards } from '@/components/landing/sections/ArtCards';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { Split } from '@/components/landing/sections/Split';
import { TrialSection } from '@/components/landing/trial/TrialSection';
import { LANDING_SHELL } from '@/components/landing/ui/styles';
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
      <section className={cn(LANDING_SHELL, 'mt-4 md:mt-6')}>
        <dl className={cn('grid gap-4 lg:grid-cols-3 lg:gap-6')}>
          {facts.map(([name, big, small], i) => (
            <div key={name} data-fact className={cn('flex flex-col rounded-landing-card-sm p-6.5 md:rounded-landing-card md:p-10', i ? 'bg-card' : 'bg-brand text-on-brand')}>
              <dt className={cn('text-[16px]/[1.3] font-medium md:text-[18px]/[1.3]', i && 'text-brand')}>{name}</dt>
              <dd className="mt-7.5 flex flex-1 flex-col justify-end md:mt-15">
                <span className="text-[28px]/[1.12] font-semibold tracking-[-0.02em] text-balance md:text-[36px]/[1.1]">{big}</span>
                <span className={cn('mt-3 text-[16px]/[1.4] md:text-[18px]/[1.4]', i && 'text-secondary')}>{small}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4.5 text-[13px]/[1.5] text-secondary md:text-[15px]">Hay excepciones por actividad. {SOURCE_STPS}</p>
      </section>
      <Lit>{s.lit}</Lit>
      <ArtCards title="Así te ayuda Jormenda" items={s.cards} />
      <Split {...s.split} cta={['Calcular mis horas extra', '/horas-extra#costo']} />
      <Faq title="Dudas para tu tamaño" items={s.faq} />
      <nav aria-label="Otros tamaños" className={cn(LANDING_SHELL, 'mt-24 md:mt-45')}>
        <h2 className="text-[22px]/[1.2] font-semibold md:text-[28px]/[1.2]">¿Son más o son menos?</h2>
        <ul className="mt-5 flex flex-wrap gap-3 md:mt-7.5 md:gap-4">
          {Object.entries(SIZE_PAGES).filter(([, o]) => o.size !== s.size).map(([slug, o]) => (
            <li key={slug}><Link to={`/empresas/${slug}`} className="flex h-12.5 items-center rounded-full bg-card px-6 text-[16px] font-semibold transition-colors hover:bg-brand hover:text-on-brand md:h-16 md:px-8.5 md:text-[19px]">{o.size}</Link></li>
          ))}
        </ul>
      </nav>
      <TrialSection />
    </>
  );
}
