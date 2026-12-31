import { LegalList } from '@/components/landing/sections/LegalList';
import { LANDING_SHELL, LEAD } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { TERMS } from '@/utils/data/landing/legal';

// `/terminos` — pública. Términos y condiciones del dueño (el trabajador no acepta términos).
// Texto provisional: después traerá el vigente de GET /api/legal/terms.
export const TermsPage = () => (
  <section className={cn(LANDING_SHELL, 'mt-30 md:mt-50')}>
    <h1 className="text-[length:min(46px,12vw)]/[1.05] font-semibold tracking-[-0.02em] md:text-[76px]/[1]">Términos y condiciones</h1>
    <p className={cn(LEAD, 'mt-4 max-w-190 md:mt-6.5')}>Qué aplica en esta versión del sitio.</p>
    <div className={cn('mt-15 md:mt-30')}><LegalList items={TERMS} /></div>
  </section>
);
