// `/aviso-de-privacidad` — pública. Todas las versiones juntas: el footer no sabe quién lo ve y cada quien llega con su ancla.
// Vacía por ahora. Contacto (formulario de la landing) será texto fijo aquí; dueños y trabajadores traerán su texto vigente de
// GET /api/legal/privacy-notice?audience=owner|worker.
export const PrivacyNoticePage = () => (
  <div className="landing-shell flex min-h-[60vh] flex-col gap-40 pt-120 md:gap-60 md:pt-200">
    <h1 className="text-[calc(3.4*var(--landing-rem))]/[1.05] font-semibold tracking-[-0.02em] md:text-[calc(7.2*var(--landing-rem))]/[1]">Aviso de privacidad</h1>
    <section id="contacto">
      <h2 className="text-[calc(2.4*var(--landing-rem))]/[1.15] font-semibold tracking-[-0.02em] md:text-[calc(3.6*var(--landing-rem))]/[1.15]">Para quien nos contacta</h2>
    </section>
    <section id="duenos">
      <h2 className="text-[calc(2.4*var(--landing-rem))]/[1.15] font-semibold tracking-[-0.02em] md:text-[calc(3.6*var(--landing-rem))]/[1.15]">Para dueños de empresa</h2>
    </section>
    <section id="trabajadores">
      <h2 className="text-[calc(2.4*var(--landing-rem))]/[1.15] font-semibold tracking-[-0.02em] md:text-[calc(3.6*var(--landing-rem))]/[1.15]">Para trabajadores</h2>
    </section>
  </div>
);
