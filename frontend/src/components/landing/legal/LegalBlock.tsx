import type { ReactNode } from 'react';
import { SectionTitle } from '@/components/landing/ui/SectionTitle';

type TLegalBlockProps = {
  id?: string;
  title: string;
  children: ReactNode;
};

// Un tema de una página legal. Con `id`, otras pantallas lo enlazan (el aviso de privacidad: `#contacto`, `#duenos`, `#trabajadores`).
export const LegalBlock = ({ id, title, children }: TLegalBlockProps) => (
  <div id={id} className="flex scroll-mt-30 flex-col gap-6 border-t border-line pt-12">
    <SectionTitle size="card" as="h2">
      {title}
    </SectionTitle>
    <div className="flex flex-col gap-4 text-base text-secondary lg:text-lg [&_strong]:font-medium [&_strong]:text-main">{children}</div>
  </div>
);
