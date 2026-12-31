import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { VideoBanner } from '@/components/landing/sections/VideoBanner';

// `/recursos`
export function ResourcesPage() {
  return (
    <>
      <CenterHero eyebrow="Recursos" title="Herramientas para" mark="llevar bien la jornada" text="Guías, calculadoras y formatos. Gratis y sin dejar tus datos." />
      <ResourceCards className="mt-12.5 md:mt-22.5" />
      <VideoBanner />
      <CtaBreaker />
    </>
  );
}
