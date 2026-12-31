import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { Checklist } from '@/components/landing/resources/Checklist';
import { ResourceCards } from '@/components/landing/resources/ResourceCards';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { WhenTool } from '@/components/landing/sections/WhenTool';
import { LANDING_SHELL } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';

// `/recursos/lista-de-preparacion`
export function ChecklistPage() {
  return (
    <>
      <CenterHero eyebrow="Guía" title="Prepárate en" mark="siete pasos" text="Marca lo que ya tienes. Se borra al cerrar la página." />
      <section id="lista" className={cn(LANDING_SHELL, 'mt-11 md:mt-20')}>
        <div className={cn('mx-auto max-w-275 rounded-landing-card-sm bg-card p-5.5 py-8.5 md:rounded-landing-card md:p-15')}><Checklist /></div>
      </section>
      <WhenTool />
      <ResourceCards skip="/recursos/lista-de-preparacion" title="Más recursos" />
      <CtaBreaker />
    </>
  );
}
