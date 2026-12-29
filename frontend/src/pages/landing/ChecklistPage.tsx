import { CtaBreaker } from '@/components/landing/home/CtaBreaker';
import { Checklist } from '@/components/landing/resources/Checklist';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { WhenTool } from '@/components/landing/sections/WhenTool';
import { TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';

// `/recursos/lista-de-preparacion`
export function ChecklistPage() {
  return (
    <>
      <CenterHero eyebrow="Guía" title="Prepárate en" mark="siete pasos" text="Marca lo que ya tienes. Se borra al cerrar la página." />
      <section id="lista" className="landing-shell mt-44 md:mt-80">
        <div className={cn('mx-auto max-w-1100 rounded-landing-card-sm bg-white p-22 py-34 md:rounded-landing-card md:p-60', TABLET)}><Checklist /></div>
      </section>
      <WhenTool />
      <ResourceCards skip="/recursos/lista-de-preparacion" title="Más recursos" />
      <CtaBreaker />
    </>
  );
}
