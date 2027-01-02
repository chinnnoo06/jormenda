import { DemoForm } from '@/components/landing/demo/DemoForm';
import { DemoParts } from '@/components/landing/demo/DemoParts';
import { CenterHero } from '@/components/landing/sections/CenterHero';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';

// `/demo`: se pide con el formulario y el enlace del video llega al correo.
export const DemoPage = () => (
  <>
    <CenterHero
      eyebrow="Demo en video"
      title="Mira Jormenda"
      highlight="por dentro"
      text="Cómo registra su jornada tu gente, cómo se corrige una hora y cómo queda el reporte. Déjanos tus datos y te mandamos el video a tu correo."
    >
      <div id="formulario" className="flex flex-col gap-4 lg:flex-row">
        <div className="min-w-0 rounded-3xl bg-card p-6 lg:w-7/12 lg:p-12">
          <DemoForm />
        </div>
        <div className="min-w-0 lg:w-5/12">
          <DemoParts />
        </div>
      </div>
    </CenterHero>
    <CtaBreaker />
  </>
);
