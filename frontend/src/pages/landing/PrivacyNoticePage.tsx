import { LegalList } from '@/components/landing/sections/LegalList';
import { H2, LEAD, TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { PRIVACY } from '@/utils/data/landing/legal';

// `/aviso-de-privacidad` — pública. Todas las versiones juntas: el footer no sabe quién lo ve y cada quien llega con su ancla.
// Texto provisional. Contacto (formulario de la landing) será texto fijo aquí; dueños y trabajadores traerán su texto vigente de
// GET /api/legal/privacy-notice?audience=owner|worker.
export const PrivacyNoticePage = () => (
  <section className="landing-shell mt-120 md:mt-200">
    <h1 className="text-[length:min(calc(4.6*var(--landing-rem)),12vw)]/[1.05] font-semibold tracking-[-0.02em] md:text-[calc(7.6*var(--landing-rem))]/[1]">Aviso de privacidad</h1>
    <p className={cn(LEAD, 'mt-16 max-w-760 md:mt-26')}>Qué pasa con tus datos en esta versión del sitio.</p>
    {PRIVACY.map((p) => (
      <div key={p.id} id={p.id} className={cn('mt-60 scroll-mt-90 md:mt-120', TABLET)}>
        <h2 className={cn(H2, 'mb-24 md:mb-40')}>{p.title}</h2>
        <LegalList items={p.items} />
      </div>
    ))}
  </section>
);
