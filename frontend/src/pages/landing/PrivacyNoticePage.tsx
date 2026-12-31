import { LegalList } from '@/components/landing/sections/LegalList';
import { H2, LANDING_SHELL, LEAD } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { PRIVACY } from '@/utils/data/landing/legal';

// `/aviso-de-privacidad` — pública. Todas las versiones juntas: el footer no sabe quién lo ve y cada quien llega con su ancla.
// Texto provisional. Contacto (formulario de la landing) será texto fijo aquí; dueños y trabajadores traerán su texto vigente de
// GET /api/legal/privacy-notice?audience=owner|worker.
export const PrivacyNoticePage = () => (
  <section className={cn(LANDING_SHELL, 'mt-30 md:mt-50')}>
    <h1 className="text-[length:min(46px,12vw)]/[1.05] font-semibold tracking-[-0.02em] md:text-[76px]/[1]">Aviso de privacidad</h1>
    <p className={cn(LEAD, 'mt-4 max-w-190 md:mt-6.5')}>Qué pasa con tus datos en esta versión del sitio.</p>
    {PRIVACY.map((p) => (
      <div key={p.id} id={p.id} className={cn('mt-15 scroll-mt-22.5 md:mt-30')}>
        <h2 className={cn(H2, 'mb-6 md:mb-10')}>{p.title}</h2>
        <LegalList items={p.items} />
      </div>
    ))}
  </section>
);
