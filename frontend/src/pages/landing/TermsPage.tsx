import { LegalList } from '@/components/landing/sections/LegalList';
import { LEAD, TABLET } from '@/components/landing/ui/styles';
import { cn } from '@/utils/cn';
import { TERMS } from '@/utils/data/landing/legal';

// `/terminos` — pública. Términos y condiciones del dueño (el trabajador no acepta términos).
// Texto provisional: después traerá el vigente de GET /api/legal/terms.
export const TermsPage = () => (
  <section className="landing-shell mt-120 md:mt-200">
    <h1 className="text-[length:min(calc(4.6*var(--landing-rem)),12vw)]/[1.05] font-semibold tracking-[-0.02em] md:text-[calc(7.6*var(--landing-rem))]/[1]">Términos y condiciones</h1>
    <p className={cn(LEAD, 'mt-16 max-w-760 md:mt-26')}>Qué aplica en esta versión del sitio.</p>
    <div className={cn('mt-60 md:mt-120', TABLET)}><LegalList items={TERMS} /></div>
  </section>
);
