import { SectionTitle } from '@/components/landing/ui/SectionTitle';

// `/terminos` — pública. Términos y condiciones del dueño (el trabajador no acepta términos).
// Vacía por ahora: después traerá el texto vigente de GET /api/legal/terms.
export const TermsPage = () => (
  <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col gap-6 bg-paper p-5 text-ink lg:py-16">
    <SectionTitle as="h1">Términos y condiciones</SectionTitle>
  </main>
);
