import { MegaPanel } from '@/components/landing/layout/MegaPanel';
import type { TMegaKey } from '@/types/landing/navigation';

/** Cierra el panel al elegir un enlace, también cuando solo cambia el ancla. */
export function MegaContent({ id, onNavigate }: { id: TMegaKey; onNavigate: () => void }) {
  return (
    <div onClick={(e) => (e.target as Element).closest('a') && onNavigate()}>
      <MegaPanel id={id} />
    </div>
  );
}
