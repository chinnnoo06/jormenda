import { SectionTitle } from '@/components/landing/ui/SectionTitle';

// `/aviso-de-privacidad` — pública. Todas las versiones juntas: el footer no sabe quién lo ve y cada quien llega con su ancla.
// Vacía por ahora. Contacto (formulario de la landing) será texto fijo aquí; dueños y trabajadores traerán su texto vigente de
// GET /api/legal/privacy-notice?audience=owner|worker.
export const PrivacyNoticePage = () => (
  <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col gap-10 bg-paper p-5 text-ink lg:py-16">
    <SectionTitle as="h1">Aviso de privacidad</SectionTitle>
    <section id="contacto" className="scroll-mt-6">
      <SectionTitle>Para quien nos contacta</SectionTitle>
    </section>
    <section id="duenos" className="scroll-mt-6">
      <SectionTitle>Para dueños de empresa</SectionTitle>
    </section>
    <section id="trabajadores" className="scroll-mt-6">
      <SectionTitle>Para trabajadores</SectionTitle>
    </section>
  </main>
);
