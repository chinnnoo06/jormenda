import { ArtCards } from '@/components/landing/sections/ArtCards';
import { Compare } from '@/components/landing/sections/Compare';
import { Faq } from '@/components/landing/sections/Faq';
import { Lit } from '@/components/landing/sections/Lit';
import { PhotoHero } from '@/components/landing/sections/PhotoHero';
import { Split } from '@/components/landing/sections/Split';
import { VideoBanner } from '@/components/landing/sections/VideoBanner';
import { TrialSection } from '@/components/landing/trial/TrialSection';
import { TRIAL_CTA } from '@/utils/data/landing/pricing';
import { SECTOR_PAGES, WITH_JORMENDA } from '@/utils/data/landing/sectorPages';

// `/giros/…`
export function SectorPage({ slug }: { slug: string }) {
  const s = SECTOR_PAGES[slug];
  return (
    <>
      <PhotoHero eyebrow={s.name} title={s.title} text={s.text} photo={s.photo} alt={s.alt} cta={[TRIAL_CTA, '#prueba']} more={['Ver demo', '/demo']} />
      <Lit>{s.lit}</Lit>
      <ArtCards title={s.cardsTitle} items={s.cards} />
      <VideoBanner />
      <Split {...s.split} cta={['Ver precios', '/precios']} />
      <Compare title="Lo que cambia" no={['Como se lleva hoy', s.today]} yes={['Con Jormenda', WITH_JORMENDA]} />
      <Faq title={`Dudas de ${s.name.toLowerCase()}`} items={s.faq} />
      <TrialSection />
    </>
  );
}
