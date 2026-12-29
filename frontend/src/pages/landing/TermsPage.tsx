// `/terminos` — pública. Términos y condiciones del dueño (el trabajador no acepta términos).
// Vacía por ahora: después traerá el texto vigente de GET /api/legal/terms.
export const TermsPage = () => (
  <div className="landing-shell flex min-h-[60vh] flex-col gap-40 pt-120 md:gap-60 md:pt-200">
    <h1 className="text-[calc(3.4*var(--landing-rem))]/[1.05] font-semibold tracking-[-0.02em] md:text-[calc(7.2*var(--landing-rem))]/[1]">Términos y condiciones</h1>
  </div>
);
