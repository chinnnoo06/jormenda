import { MegaPanel } from '@/components/landing/ui/layout/header/mega/MegaPanel';
import type { TMegaKey } from '@/types/landing/navigation';

// Cierra el panel al elegir un enlace, también cuando solo cambia el ancla.
export const MegaContent = ({ id, onNavigate }: { id: TMegaKey; onNavigate: () => void }) => {
  return (
    <div onClick={(e) => (e.target as Element).closest('a') && onNavigate()}>
      <MegaPanel id={id} />
    </div>
  );
};
