import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ToastNotification } from '@/components/ui/ToastNotification';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { cn } from '@/utils/cn';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';

type TDialogProps = {
  open: boolean;
  onClose?: () => void;
  /** Obligatorio: no se cierra con Esc ni con clic en el fondo. */
  required?: boolean;
  className?: string;
  children: ReactNode;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
};

// Base de todos los modales: la etiqueta <dialog> del navegador.
// showModal() bloquea la página de atrás, atrapa el foco, cierra con Esc y regresa el foco al cerrar.
// Dura lo mismo que la transición (duration-300).
const CLOSE_DURATION_MS = 300;

export const Dialog = ({ open, onClose, required = false, className, children, ...aria }: TDialogProps) => {
  const ref = useRef<HTMLDialogElement>(null);
  const [rendered, setRendered] = useState(open);
  useLockBodyScroll(open);

  // El contenido se queda montado mientras dura la animación de salida y después se desmonta (los formularios se reinician).
  if (open && !rendered) setRendered(true);
  const closing = !open && rendered;

  // Salida: primero se anima con el <dialog> todavía abierto (data-closing) y al terminar se cierra.
  // Así se ve también en Firefox, que no tiene overlay y lo quitaría de golpe al llamar close().
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      return;
    }
    const timeout = setTimeout(() => {
      if (dialog.open) dialog.close();
      setRendered(false);
    }, CLOSE_DURATION_MS);
    return () => clearTimeout(timeout);
  }, [open]);

  return (
    <dialog
      ref={ref}
      {...aria}
      data-closing={closing || undefined}
      // Esc: el estado lo decide React, no el navegador.
      onCancel={(event) => {
        event.preventDefault();
        if (!required) onClose?.();
      }}
      // Si el navegador lo cerró por su cuenta (p. ej. Esc repetido), se reabre o se avisa.
      onClose={() => {
        if (!open) return;
        if (required) ref.current?.showModal();
        else onClose?.();
      }}
      // El clic en el fondo oscuro llega al <dialog> mismo; el contenido va en un div aparte.
      onClick={(event) => {
        if (event.target === event.currentTarget && !required) onClose?.();
      }}
      className={cn(
        'm-auto text-left whitespace-normal max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-xl border border-line bg-card p-0 text-main shadow-lg',
        // Entrada (starting:open) y salida (data-closing, todavía abierto).
        'scale-95 opacity-0 open:scale-none open:opacity-100 starting:open:scale-95 starting:open:opacity-0 open:data-closing:scale-95 open:data-closing:opacity-0',
        'transition-[opacity,scale,overlay,display] transition-discrete duration-300',
        'backdrop:bg-main/0 open:backdrop:bg-main/50 starting:open:backdrop:bg-main/0 open:data-closing:backdrop:bg-main/0',
        'backdrop:transition-[background-color,overlay,display] backdrop:transition-discrete backdrop:duration-300',
        className,
      )}
    >
      {rendered && children}
      {/* El <dialog> está en la capa superior y vuelve inerte lo de afuera: sus toasts van aquí dentro.
          Abierto lleva scale-none: cualquier scale haría que el toast (fixed) se acomodara dentro del modal. */}
      {rendered && <ToastNotification id={MODAL_TOASTER_ID} />}
    </dialog>
  );
};
